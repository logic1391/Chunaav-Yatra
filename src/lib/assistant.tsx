import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { OFFICIAL_LINKS } from '../data/sample';

/**
 * चुनाव Assistant client.
 *
 * Replies come from the app server (server.ts), which proxies Google Gemini and
 * keeps GEMINI_API_KEY on the server. If the server has no key, or the app is
 * served statically without the server, the assistant falls back to a small
 * built-in FAQ and the UI says so.
 */

export type AiStatus = 'checking' | 'online' | 'offline';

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
  status: AiStatus;
  model: string | null;
  send: (text: string) => Promise<string>;
  reset: () => void;
}

const AssistantContext = createContext<Ctx | null>(null);

let uid = 0;
const nextId = () => `m${Date.now()}-${uid++}`;

export function AssistantProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<AiStatus>('checking');
  const [model, setModel] = useState<string | null>(null);
  const historyRef = useRef<{ role: 'user' | 'model'; text: string }[]>([]);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch('/api/health', { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: { ai?: boolean; model?: string | null }) => {
        setStatus(d.ai ? 'online' : 'offline');
        setModel(d.model ?? null);
      })
      .catch(() => !ctrl.signal.aborted && setStatus('offline'));
    return () => ctrl.abort();
  }, []);

  const send = useCallback(
    async (text: string) => {
      const q = text.trim();
      if (!q) return '';
      const userMsg: Message = { id: nextId(), role: 'user', text: q };
      const replyId = nextId();

      if (status !== 'online') {
        const answer = offlineAnswer(q);
        setMessages((m) => [...m, userMsg, { id: replyId, role: 'model', text: answer, offline: true }]);
        return answer;
      }

      setMessages((m) => [...m, userMsg, { id: replyId, role: 'model', text: '' }]);
      setBusy(true);
      let full = '';
      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: q, history: historyRef.current }),
        });
        if (!res.ok || !res.body) {
          const err = await res.json().catch(() => ({}));
          throw new Error((err as { error?: string }).error || `HTTP ${res.status}`);
        }
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          full += decoder.decode(value, { stream: true });
          const snapshot = full;
          setMessages((m) => m.map((msg) => (msg.id === replyId ? { ...msg, text: snapshot } : msg)));
        }
        if (!full.trim()) throw new Error('Empty response');
        historyRef.current = [...historyRef.current, { role: 'user' as const, text: q }, { role: 'model' as const, text: full }].slice(-20);
        return full;
      } catch (err) {
        console.error('Assistant request failed', err);
        const reason = err instanceof Error && err.message.startsWith('Too many') ? err.message : "I couldn't reach the AI service right now.";
        const fallback = `${reason} Here's a built-in answer instead:\n\n${offlineAnswer(q)}`;
        setMessages((m) =>
          m.map((msg) => (msg.id === replyId ? { ...msg, text: fallback, offline: true, error: true } : msg)),
        );
        return fallback;
      } finally {
        setBusy(false);
      }
    },
    [status],
  );

  const reset = useCallback(() => {
    historyRef.current = [];
    setMessages([GREETING]);
  }, []);

  return (
    <AssistantContext.Provider value={{ messages, busy, status, model, send, reset }}>{children}</AssistantContext.Provider>
  );
}

export function useAssistant() {
  const ctx = useContext(AssistantContext);
  if (!ctx) throw new Error('useAssistant must be used inside AssistantProvider');
  return ctx;
}
