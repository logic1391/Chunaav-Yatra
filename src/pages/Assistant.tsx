import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  BadgeCheck,
  CheckCircle,
  Fingerprint,
  Lock,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Shield,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { GlassPanel } from '../components/ui';
import { useAssistant, type Message } from '../lib/assistant';
import { cn } from '../lib/utils';

/** Minimal formatter: keeps line breaks, renders **bold** and bare URLs as links. */
function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s)]+)/g);
  return (
    <p className="whitespace-pre-wrap break-words">
      {parts.map((p, i) =>
        p.startsWith('**') && p.endsWith('**') ? (
          <strong key={i}>{p.slice(2, -2)}</strong>
        ) : /^https?:\/\//.test(p) ? (
          <a key={i} href={p} target="_blank" rel="noreferrer" className="underline text-primary">
            {p}
          </a>
        ) : (
          <React.Fragment key={i}>{p}</React.Fragment>
        ),
      )}
    </p>
  );
}

const StatusPill = () => {
  const { status, model } = useAssistant();
  const label = status === 'online' ? 'Gemini powered' : status === 'checking' ? 'Connecting…' : 'Offline mode';
  return (
    <div
      className="px-3 py-1 rounded-full bg-white/60 flex items-center gap-2"
      title={status === 'online' ? `Model: ${model}` : 'Set GEMINI_API_KEY on the server to enable AI answers'}
    >
      <span
        className={cn(
          'w-2 h-2 rounded-full',
          status === 'online' ? 'bg-green-500' : status === 'checking' ? 'bg-slate-400 animate-pulse' : 'bg-amber-500',
        )}
      />
      <span className="hidden sm:inline text-[11px] font-bold uppercase tracking-wider text-slate-700">{label}</span>
      <span className="sr-only sm:hidden">{label}</span>
    </div>
  );
};

const OfflineBanner = () => {
  const { status } = useAssistant();
  if (status !== 'offline') return null;
  return (
    <div role="status" className="w-full mb-6 p-4 rounded-lg bg-amber-50/90 border border-amber-200 text-amber-900 text-sm flex gap-3">
      <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
      <p>
        <strong>AI answers are off.</strong> The server has no <code className="font-mono">GEMINI_API_KEY</code> (or the app
        is running without its server). Add the key to <code className="font-mono">.env</code> and start the app with{' '}
        <code className="font-mono">npm run dev</code>. Until then you&apos;ll get built-in answers to common questions.
      </p>
    </div>
  );
};

const Header = ({ title, right }: { title: string; right?: React.ReactNode }) => (
  <header className="fixed top-0 w-full z-50 glass-panel shadow-sm rounded-none">
    <div className="flex justify-between items-center h-16 px-4 sm:px-8 gap-2">
      <div className="flex items-center gap-3 min-w-0">
        <Link to="/dashboard" aria-label="Back to dashboard" className="p-2 -ml-2 rounded-full hover:bg-white/50">
          <ArrowLeft className="w-5 h-5 text-slate-700" />
        </Link>
        <Shield className="w-6 h-6 text-pink-500 shrink-0" />
        <span className="text-lg sm:text-xl font-bold text-slate-900 truncate">{title}</span>
      </div>
      <div className="flex items-center gap-2">{right}</div>
    </div>
  </header>
);

const Bubble = ({ m }: { m: Message }) =>
  m.role === 'user' ? (
    <div className="flex justify-end">
      <div className="max-w-[85%] rounded-lg rounded-tr-none px-5 py-3 bg-gradient-to-r from-tertiary to-primary text-white shadow">
        <RichText text={m.text} />
      </div>
    </div>
  ) : (
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-pink-500 shrink-0">
        <Sparkles className="w-5 h-5" />
      </div>
      <GlassPanel className="px-5 py-4 rounded-tl-none max-w-[85%] shadow-sm text-on-surface">
        {m.text ? <RichText text={m.text} /> : <span className="inline-flex gap-1 py-2"><Dot /><Dot d={0.15} /><Dot d={0.3} /></span>}
        {m.offline && (
          <p className="mt-2 text-[10px] font-bold uppercase tracking-wider text-amber-700">
            {m.error ? 'AI unavailable — offline answer' : 'Offline answer'}
          </p>
        )}
      </GlassPanel>
    </div>
  );

const Dot = ({ d = 0 }: { d?: number }) => (
  <motion.span
    className="w-2 h-2 rounded-full bg-slate-400"
    animate={{ opacity: [0.3, 1, 0.3] }}
    transition={{ duration: 1, repeat: Infinity, delay: d }}
  />
);

const QUICK = [
  { label: "Yes, I'm a first-time voter", icon: Shield, prompt: "I'm a first-time voter. How do I register and what do I need?" },
  { label: "No, I've voted before", icon: BadgeCheck, prompt: "I've voted before. What should I check before the next election?" },
  { label: 'What ID should I carry?', icon: Fingerprint, prompt: 'What ID documents can I carry to the polling booth?' },
];

export const AssistantView = () => {
  const { messages, busy, send, reset, status } = useAssistant();
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'end' });
  }, [messages]);

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || busy) return;
    void send(input);
    setInput('');
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header
        title="चुनाव Assistant"
        right={
          <>
            <StatusPill />
            <button onClick={reset} aria-label="New conversation" title="New conversation" className="p-2 rounded-full hover:bg-white/50">
              <RotateCcw className="w-5 h-5 text-slate-600" />
            </button>
          </>
        }
      />

      <main className="flex-grow pt-24 pb-40 px-4 sm:px-6 max-w-3xl mx-auto w-full">
        <OfflineBanner />
        <div className="space-y-5" aria-live="polite">
          {messages.map((m) => (
            <Bubble key={m.id} m={m} />
          ))}
        </div>

        {messages.length <= 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8 sm:pl-12">
            {QUICK.map((q) => (
              <button
                key={q.label}
                onClick={() => void send(q.prompt)}
                disabled={busy}
                className="glass-chip p-3 sm:p-5 rounded-lg flex sm:flex-col items-center gap-3 hover:bg-white/60 text-left sm:text-center"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full bg-tertiary/10 flex items-center justify-center text-tertiary">
                  <q.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <span className="font-semibold text-slate-900">{q.label}</span>
              </button>
            ))}
          </div>
        )}

        <div className="mt-10 flex items-center justify-center gap-2 text-[11px] text-slate-500">
          <Lock className="w-3 h-3" />
          Conversations are not saved. {status === 'online' ? 'Messages are sent to Google Gemini to generate replies.' : ''} The
          assistant is non-partisan and may make mistakes; verify with eci.gov.in.
        </div>
        <div ref={endRef} />
      </main>

      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-2xl px-4 z-50">
        <GlassPanel variant="heavy" className="p-2 pl-3 rounded-full flex items-center gap-2 shadow-xl">
          <Link to="/voice" aria-label="Voice mode" className="p-2 text-slate-500 hover:text-pink-500">
            <Mic className="w-6 h-6" />
          </Link>
          <form onSubmit={submit} className="flex-grow flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a question…"
              aria-label="Your question"
              className="flex-grow bg-transparent outline-none px-2 py-2 text-on-surface placeholder:text-slate-500 min-w-0"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label="Send"
              className="bg-gradient-to-r from-tertiary to-primary text-white p-3 rounded-full shadow-lg disabled:opacity-50"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </GlassPanel>
      </div>
    </div>
  );
};

// --- Voice mode -------------------------------------------------------------

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
}

type SRConstructor = new () => SpeechRecognitionLike;

function getRecognition(): SRConstructor | null {
  const w = window as unknown as { SpeechRecognition?: SRConstructor; webkitSpeechRecognition?: SRConstructor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

function speak(text: string, lang: string) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/\*\*/g, '').replace(/https?:\/\/\S+/g, 'the link on screen'));
  u.lang = lang;
  window.speechSynthesis.speak(u);
}

export const VoiceAssistantView = () => {
  const { messages, busy, send } = useAssistant();
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState('');
  const [error, setError] = useState('');
  const [lang, setLang] = useState<'en-IN' | 'hi-IN'>('en-IN');
  const [muted, setMuted] = useState(false);
  const recRef = useRef<SpeechRecognitionLike | null>(null);
  const Recognition = typeof window !== 'undefined' ? getRecognition() : null;

  useEffect(
    () => () => {
      recRef.current?.stop();
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    },
    [],
  );

  const ask = async (text: string) => {
    const reply = await send(text);
    if (!muted && reply) speak(reply, lang);
  };

  const toggle = () => {
    setError('');
    if (!Recognition) return;
    if (listening) {
      recRef.current?.stop();
      return;
    }
    const rec = new Recognition();
    rec.lang = lang;
    rec.interimResults = true;
    rec.continuous = false;
    let finalText = '';
    rec.onresult = (e) => {
      let text = '';
      for (let i = 0; i < e.results.length; i++) {
        text += e.results[i][0].transcript;
        if (e.results[i].isFinal) finalText = text;
      }
      setInterim(text);
    };
    rec.onerror = (e) => setError(e.error === 'not-allowed' ? 'Microphone permission was denied.' : `Speech error: ${e.error}`);
    rec.onend = () => {
      setListening(false);
      setInterim('');
      if (finalText.trim()) void ask(finalText);
    };
    recRef.current = rec;
    rec.start();
    setListening(true);
  };

  const last = [...messages].reverse().find((m) => m.role === 'model');
  const lastUser = [...messages].reverse().find((m) => m.role === 'user');

  return (
    <div className="flex flex-col min-h-screen">
      <Header
        title="Voice Assistant"
        right={
          <>
            <StatusPill />
            <button
              onClick={() => setLang((l) => (l === 'en-IN' ? 'hi-IN' : 'en-IN'))}
              className="px-3 py-1 rounded-full bg-white/50 text-xs font-bold"
              aria-label="Switch language"
            >
              {lang === 'en-IN' ? 'EN' : 'हिं'}
            </button>
            <button onClick={() => setMuted((m) => !m)} aria-label={muted ? 'Unmute replies' : 'Mute replies'} className="p-2 rounded-full hover:bg-white/50">
              {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
          </>
        }
      />

      <main className="flex-grow pt-24 pb-6 px-4 sm:px-6 flex flex-col items-center justify-center max-w-3xl mx-auto w-full">
        <OfflineBanner />
        <div className="relative w-[140px] h-[140px] sm:w-[200px] sm:h-[200px] flex items-center justify-center mb-6 sm:mb-8">
          <div className="absolute inset-0 border-2 border-white/40 rounded-full animate-[spin_4s_linear_infinite] scale-125 opacity-30" />
          <motion.div
            animate={listening || busy ? { scale: [1, 1.4, 1], opacity: [0.9, 0.4, 0.9] } : { scale: 1, opacity: 0.7 }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-20 h-20 sm:w-28 sm:h-28 bg-gradient-to-br from-tertiary to-primary rounded-full blur-[10px] shadow-[0_0_60px_rgba(123,65,180,0.4)]"
          />
          <div className="absolute w-14 h-14 sm:w-20 sm:h-20 bg-white/80 rounded-full blur-[2px]" />
        </div>

        <div className="text-center w-full" aria-live="polite">
          <div className="flex items-center gap-2 justify-center mb-3 opacity-70">
            <Volume2 className="w-4 h-4 text-slate-600" />
            <span className="text-12 font-bold tracking-widest uppercase">
              {listening ? 'Listening…' : busy ? 'Thinking…' : 'Ready'}
            </span>
          </div>
          {interim || (listening && !interim) ? (
            <p className="text-24 font-bold text-slate-900">“{interim || '…'}”</p>
          ) : (
            <>
              {lastUser && <p className="text-slate-500 mb-3">You: “{lastUser.text}”</p>}
              <GlassPanel className="p-5 text-left max-h-[40vh] overflow-y-auto">
                {last?.text ? <RichText text={last.text} /> : <span className="text-slate-400">…</span>}
              </GlassPanel>
            </>
          )}
        </div>

        {messages.length <= 1 && (
          <div className="flex flex-wrap gap-3 w-full justify-center mt-8">
            <button onClick={() => void ask(QUICK[0].prompt)} className="glass-chip px-6 py-3 rounded-full flex items-center gap-2 hover:bg-white/60">
              <Fingerprint className="text-tertiary w-5 h-5" />
              <span className="font-semibold">Yes, first time</span>
            </button>
            <button onClick={() => void ask(QUICK[1].prompt)} className="glass-chip px-6 py-3 rounded-full flex items-center gap-2 hover:bg-white/60">
              <CheckCircle className="text-primary w-5 h-5" />
              <span className="font-semibold">No, I&apos;ve voted</span>
            </button>
          </div>
        )}
        {error && <p className="mt-6 text-sm text-error">{error}</p>}
      </main>

      <div className="w-full px-8 pt-2 pb-8">
        <div className="max-w-md mx-auto flex flex-col items-center gap-3">
          {Recognition ? (
            <>
              <button
                onClick={toggle}
                disabled={busy}
                aria-label={listening ? 'Stop listening' : 'Start talking'}
                className={cn(
                  'w-24 h-24 rounded-full text-white flex items-center justify-center shadow-2xl active:scale-95 transition-all hover:scale-105 border-4 border-white/30 disabled:opacity-60',
                  listening ? 'bg-gradient-to-br from-rose-500 to-pink-600' : 'bg-gradient-to-br from-tertiary to-primary',
                )}
              >
                {listening ? <MicOff className="w-10 h-10" /> : <Mic className="w-10 h-10" />}
              </button>
              <span className="text-12 font-bold text-slate-600 bg-white/40 backdrop-blur-md px-4 py-1 rounded-full uppercase">
                {listening ? 'Tap to stop' : 'Tap to talk'}
              </span>
            </>
          ) : (
            <GlassPanel className="p-4 text-sm text-center">
              Voice input isn&apos;t supported in this browser (try Chrome or Edge).{' '}
              <Link to="/assistant" className="text-primary font-semibold underline">
                Use text chat
              </Link>
            </GlassPanel>
          )}
        </div>
      </div>
    </div>
  );
};
