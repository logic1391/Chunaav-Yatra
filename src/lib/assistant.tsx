import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import type { Chat } from '@google/genai';
import { OFFICIAL_LINKS, PARTIES } from '../data/sample';

/**
 * चुनाव Assistant: chat backed by Gemini via @google/genai.
 *
 * The key comes from GEMINI_API_KEY (see .env.example); vite.config.ts injects
 * it as process.env.GEMINI_API_KEY at build time. When it is missing the
 * assistant falls back to a small offline FAQ and says so in the UI.
 */

export const GEMINI_MODEL = 'gemini-2.5-flash';

const rawKey = process.env.GEMINI_API_KEY;
export const API_KEY = rawKey && rawKey !== 'MY_GEMINI_API_KEY' && rawKey !== 'undefined' ? rawKey : '';
export const hasApiKey = API_KEY.length > 0;

const SYSTEM_PROMPT = `You are "चुनाव Assistant", a friendly, strictly non-partisan civic helper inside the चुनाव Yatra app for Indian voters.
- Help with voter registration (Form 6 for new voters, Form 8 for corrections/shifting), checking the electoral roll, finding a polling station, what ID to carry, and how polling day works (EVM, VVPAT).
- Point users to official sources: ${OFFICIAL_LINKS.voterPortal}, ${OFFICIAL_LINKS.electoralSearch}, ${OFFICIAL_LINKS.eci} and the voter helpline ${OFFICIAL_LINKS.helpline}.
- Never tell the user whom to vote for and never rank parties or candidates. When asked about parties, describe positions neutrally.
- The parties shown in the app's Manifesto Explorer (${PARTIES.map((p) => p.name).join(', ')}) are FICTIONAL sample parties used for demonstration; say so if asked about them.
- Do not invent specific dates, deadlines or statistics. If you are not sure of a current date or rule, say so and refer to the Election Commission of India.
- Reply in the user's language (English, Hindi or Hinglish). Keep answers short, use simple steps or bullet points.`;

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  offline?: boolean;
  error?: boolean;
}

const FAQ: { keys: RegExp; answer: string }[] = [
  {
    keys: /first[- ]?time|new voter|register|registration|enrol|form ?6|पंजीकरण|नया/i,
    answer: `To register as a new voter in India:\n1. Check you are an Indian citizen aged 18+ on the qualifying date (17-year-olds can apply in advance).\n2. Fill Form 6 online at ${OFFICIAL_LINKS.voterPortal} or in the Voter Helpline app.\n3. Keep a photo, proof of age and proof of address ready.\n4. Track your application with the reference number; your EPIC (voter ID) is issued once approved.`,
  },
  {
    keys: /booth|polling station|where.*vote|find.*station|मतदान केंद्र/i,
    answer: `Search your name at ${OFFICIAL_LINKS.electoralSearch} to see your polling station and part number. The Map tab in this app shows sample stations and can open directions.`,
  },
  {
    keys: /id|document|carry|epic|aadhaar|पहचान/i,
    answer: 'Carry your EPIC (voter ID card). If you don’t have it, the Election Commission accepts several other photo IDs (for example Aadhaar, passport, driving licence) as long as your name is on the electoral roll. Check the current list on eci.gov.in.',
  },
  {
    keys: /evm|vvpat|how.*vote|voting day|polling day/i,
    answer: 'On polling day: queue at your booth, an official checks your name and ID, ink is applied to your finger, then you press the button next to your chosen candidate on the EVM. The VVPAT shows a slip for about 7 seconds so you can verify your vote.',
  },
  {
    keys: /correct|change|shift|address|form ?8/i,
    answer: `Use Form 8 on ${OFFICIAL_LINKS.voterPortal} to correct details, shift your address or replace your EPIC.`,
  },
  {
    keys: /manifesto|party|parties|candidate/i,
    answer: 'The Manifesto Explorer lets you compare party positions by topic. Note: the parties in this app are fictional samples. For real candidates, check affidavits published by the Election Commission.',
  },
];

function offlineAnswer(q: string): string {
  const hit = FAQ.find((f) => f.keys.test(q));
  return (
    hit?.answer ??
    `I can answer basic questions offline about registration, polling stations, ID documents, EVMs and correcting your details. For anything else, see ${OFFICIAL_LINKS.eci} or call ${OFFICIAL_LINKS.helpline}.`
  );
}

const GREETING: Message = {
  id: 'greeting',
  role: 'model',
  text: "Namaste! I'm your चुनाव Yatra Assistant. I can help with registration, finding your booth, what to carry on polling day and comparing manifestos. Are you a first-time voter?",
};

interface Ctx {
  messages: Message[];
  busy: boolean;
  send: (text: string) => Promise<string>;
  reset: () => void;
}

const AssistantContext = createContext<Ctx | null>(null);

let uid = 0;
const nextId = () => `m${Date.now()}-${uid++}`;

export function AssistantProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [busy, setBusy] = useState(false);
  const chatRef = useRef<Chat | null>(null);

  const getChat = async () => {
    if (!chatRef.current) {
      // Loaded on demand so the SDK isn't part of the initial bundle.
      const { GoogleGenAI } = await import('@google/genai');
      const ai = new GoogleGenAI({ apiKey: API_KEY });
      chatRef.current = ai.chats.create({
        model: GEMINI_MODEL,
        config: { systemInstruction: SYSTEM_PROMPT },
      });
    }
    return chatRef.current;
  };

  const send = useCallback(async (text: string) => {
    const q = text.trim();
    if (!q) return '';
    const userMsg: Message = { id: nextId(), role: 'user', text: q };
    const replyId = nextId();

    if (!hasApiKey) {
      const answer = offlineAnswer(q);
      setMessages((m) => [...m, userMsg, { id: replyId, role: 'model', text: answer, offline: true }]);
      return answer;
    }

    setMessages((m) => [...m, userMsg, { id: replyId, role: 'model', text: '' }]);
    setBusy(true);
    let full = '';
    try {
      const stream = await (await getChat()).sendMessageStream({ message: q });
      for await (const chunk of stream) {
        full += chunk.text ?? '';
        const snapshot = full;
        setMessages((m) => m.map((msg) => (msg.id === replyId ? { ...msg, text: snapshot } : msg)));
      }
      if (!full) throw new Error('Empty response');
      return full;
    } catch (err) {
      console.error('Gemini request failed', err);
      const fallback = `Sorry, I couldn't reach the AI service right now. Here's an offline answer instead:\n\n${offlineAnswer(q)}`;
      setMessages((m) =>
        m.map((msg) => (msg.id === replyId ? { ...msg, text: fallback, offline: true, error: true } : msg)),
      );
      chatRef.current = null;
      return fallback;
    } finally {
      setBusy(false);
    }
  }, []);

  const reset = useCallback(() => {
    chatRef.current = null;
    setMessages([GREETING]);
  }, []);

  return <AssistantContext.Provider value={{ messages, busy, send, reset }}>{children}</AssistantContext.Provider>;
}

export function useAssistant() {
  const ctx = useContext(AssistantContext);
  if (!ctx) throw new Error('useAssistant must be used inside AssistantProvider');
  return ctx;
}
