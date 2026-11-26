/**
 * चुनाव Yatra server.
 *
 * - Serves the React app (Vite middleware in development, ./dist in production).
 * - Proxies the चुनाव Assistant to Google Gemini so GEMINI_API_KEY never ships
 *   to the browser.
 *
 *   GET  /api/health  -> { ok, ai, model }
 *   POST /api/chat    -> streams the model reply as text/plain
 *        body: { message: string, history?: { role: 'user' | 'model', text: string }[] }
 */
import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response } from 'express';
import { GoogleGenAI } from '@google/genai';
import { SYSTEM_PROMPT } from './src/lib/prompt';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProd = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;
const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

const rawKey = process.env.GEMINI_API_KEY ?? '';
const API_KEY = rawKey && rawKey !== 'MY_GEMINI_API_KEY' ? rawKey : '';
const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

const MAX_MESSAGE = 2000;
const MAX_HISTORY = 20;

// Tiny in-memory rate limiter: 20 requests per minute per IP.
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 20;
}

type Turn = { role: 'user' | 'model'; text: string };

function parseBody(body: unknown): { message: string; history: Turn[] } | string {
  if (!body || typeof body !== 'object') return 'Body must be JSON.';
  const { message, history } = body as { message?: unknown; history?: unknown };
  if (typeof message !== 'string' || !message.trim()) return '`message` is required.';
  if (message.length > MAX_MESSAGE) return `Message is too long (max ${MAX_MESSAGE} characters).`;
  const turns: Turn[] = [];
  if (Array.isArray(history)) {
    for (const t of history.slice(-MAX_HISTORY)) {
      if (t && (t.role === 'user' || t.role === 'model') && typeof t.text === 'string' && t.text.trim()) {
        turns.push({ role: t.role, text: t.text.slice(0, MAX_MESSAGE * 2) });
      }
    }
  }
  // Gemini history must start with a user turn.
  while (turns.length && turns[0].role !== 'user') turns.shift();
  return { message: message.trim(), history: turns };
}

async function main() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, ai: Boolean(ai), model: ai ? MODEL : null });
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    if (!ai) {
      res.status(503).json({ error: 'AI is not configured on the server (GEMINI_API_KEY missing).' });
      return;
    }
    if (rateLimited(req.ip ?? 'unknown')) {
      res.status(429).json({ error: 'Too many requests. Please wait a minute and try again.' });
      return;
    }
    const parsed = parseBody(req.body);
    if (typeof parsed === 'string') {
      res.status(400).json({ error: parsed });
      return;
    }

    try {
      const chat = ai.chats.create({
        model: MODEL,
        config: { systemInstruction: SYSTEM_PROMPT },
        history: parsed.history.map((t) => ({ role: t.role, parts: [{ text: t.text }] })),
      });
      const stream = await chat.sendMessageStream({ message: parsed.message });
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.setHeader('X-Accel-Buffering', 'no');
      for await (const chunk of stream) {
        if (chunk.text) res.write(chunk.text);
      }
      res.end();
    } catch (err) {
      console.error('[api/chat] Gemini request failed:', err);
      if (!res.headersSent) res.status(502).json({ error: 'The AI service could not answer right now.' });
      else res.end();
    }
  });

  app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found' }));

  if (isProd) {
    const dist = path.join(__dirname, 'dist');
    app.use(express.static(dist, { index: false, maxAge: '1h' }));
    app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')));
  } else {
    const { createServer } = await import('vite');
    const vite = await createServer({ server: { middlewareMode: true }, appType: 'spa' });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`चुनाव Yatra running on http://localhost:${PORT} (${isProd ? 'production' : 'development'})`);
    console.log(ai ? `AI assistant: enabled (${MODEL})` : 'AI assistant: offline mode (set GEMINI_API_KEY to enable)');
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
