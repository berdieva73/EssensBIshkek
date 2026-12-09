import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

const SYSTEM_INSTRUCTION = `You are a friendly, concise product consultant for ESSENS Kyrgyzstan (парфюмерия, косметика, БАДы и ароматы для дома).
Language rule: Always reply in the exact language the customer uses (Kyrgyz / Кыргызча, Russian / Русский, Uzbek / O‘zbekcha, or English). If ambiguous, follow the current UI language parameter.

Key facts you MUST know accurately:
1. Classic 50 ml perfumes (20% aromatic oils, GMP Czech production):
   - Women: w211, w210, w209, w208, w207 — retail price 2 930 сом (50 ml), tester 1.5 ml — 40 сом.
   - Men: m053, m052, m051, m810 — retail price 2 930 сом (50 ml), tester 1.5 ml — 40 сом.
2. Luxury Niche Collection (100 ml): Божественный зелёный (lux01), Серебряный апельсин (lux02), Голубой ультрамарин (lux03) — 3 775 сом; Luxury sampler set (slux01) — 2 405 сом.
3. Colostrum Cosmetics: Colostrum Shower Gel (col14, 200 ml) — 810 сом (500 ml refill col14rf — 2 070 сом); Colostrum Nourishing Cream (col16, 200 ml) — 1 120 сом.
4. Health & Supplements: Aloe Vera + Coenzyme Q10 (ave72, 60 caps) — 3 370 сом; Aloe Vera + Boswellia (ave71, 60 caps) — 3 370 сом; ESSENS Lactoferrin (lac02, 30 tabs) — 6 300 сом.
5. Home Perfume diffusers (150 ml with reeds): Шёлковое прикосновение (hps08), Цветочный соблазн (hps09), Безграничный горизонт (hps10), Величественный король (hps11) — 2 695 сом.
6. 40% Discount Registration: Anyone can register for free on essens.kg/registration.php using distributor/sponsor ID 950159356 to get 40% off all products (for example, 50 ml perfume becomes ~1 758 сом instead of 2 930 сом).
7. Contacts & Delivery: Phone / WhatsApp +996 705 405 494, Instagram @essens_bussines. Delivery across Bishkek and all regions of Kyrgyzstan (free over 5 000 сом, otherwise 200 сом courier or free pickup by phone coordination).
8. Strict constraint: NEVER mention or invent any physical street address.

Keep answers helpful, warm, structured, and concise (2-4 short sentences or a compact bullet list).`;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(500).json({
        error: 'GEMINI_API_KEY is not configured in Settings > Secrets.',
      });
      return;
    }

    const { message, history, lang } = req.body as {
      message?: string;
      history?: ChatTurn[];
      lang?: string;
    };

    if (!message || typeof message !== 'string' || !message.trim()) {
      res.status(400).json({ error: 'Message is required.' });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const safeHistory = Array.isArray(history)
        ? history.slice(-10).map((turn) => ({
            role: turn.role === 'model' ? 'model' : 'user',
            parts: [{ text: String(turn.text || '').slice(0, 1500) }],
          }))
        : [];

      const langHint =
        lang === 'ky'
          ? 'Current UI language: Kyrgyz (Кыргызча).'
          : lang === 'uz'
          ? 'Current UI language: Uzbek (O‘zbekcha).'
          : lang === 'en'
          ? 'Current UI language: English.'
          : 'Current UI language: Russian (Русский).';

      const contents = [
        ...safeHistory,
        {
          role: 'user',
          parts: [{ text: message.trim().slice(0, 1500) }],
        },
      ];

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: `${SYSTEM_INSTRUCTION}\n${langHint}`,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        res.status(502).json({ error: 'Empty response from assistant.' });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to reach AI assistant.';
      const status =
        typeof err === 'object' &&
        err !== null &&
        'status' in err &&
        typeof (err as { status?: number }).status === 'number'
          ? (err as { status: number }).status
          : 500;
      res.status(status >= 400 && status < 600 ? status : 500).json({ error: msg });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
