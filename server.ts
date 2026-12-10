import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/translate', async (req: Request, res: Response) => {
    try {
      const { targetLanguage, targetCode, texts } = req.body as {
        targetLanguage?: unknown;
        targetCode?: unknown;
        texts?: unknown;
      };

      if (
        typeof targetLanguage !== 'string' ||
        !targetLanguage.trim() ||
        targetLanguage.length > 80
      ) {
        res.status(400).json({ error: 'Idioma de destino inválido.' });
        return;
      }

      if (
        !Array.isArray(texts) ||
        texts.length === 0 ||
        texts.length > 140 ||
        texts.some((item) => typeof item !== 'string' || item.length > 1500)
      ) {
        res.status(400).json({ error: 'Lote de textos inválido para traducir.' });
        return;
      }

      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'La traducción automática requiere configurar GEMINI_API_KEY en el servidor.',
        });
        return;
      }

      const cleanTexts = texts as string[];
      const langLabel =
        typeof targetCode === 'string' && targetCode.trim()
          ? `${targetLanguage.trim()} (${targetCode.trim()})`
          : targetLanguage.trim();

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: JSON.stringify({
          targetLanguage: langLabel,
          items: cleanTexts,
        }),
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            'You are a precise UI and educational content translator for an interactive science and technology app ("SciTech Lab"). Translate every string in the input "items" array from Spanish into the requested targetLanguage. Preserve array order and exact length. Preserve numbers, scientific units (kW, kWh, W/m², CO₂, L, mm/h, XP, %), symbols (·, ✓, ●, ▲), and brand name "SciTech Lab". Keep UI button labels concise.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              translations: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description:
                  'Translated strings in the exact same order and count as the input items array.',
              },
            },
            required: ['translations'],
          },
        },
      });

      const raw = (response.text ?? '{}').trim();
      const parsed = JSON.parse(raw) as { translations?: unknown };

      if (!Array.isArray(parsed.translations)) {
        res.status(502).json({ error: 'Respuesta inesperada del servicio de traducción.' });
        return;
      }

      const rawTranslations = parsed.translations;
      const translations = cleanTexts.map((original, idx) => {
        const candidate = rawTranslations[idx];
        return typeof candidate === 'string' && candidate.trim() ? candidate : original;
      });

      res.json({ translations });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Error interno al traducir.';
      console.error('[api/translate] error:', message);
      res.status(502).json({
        error: 'No se pudo completar la traducción en este momento.',
        detail: message,
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(import.meta.dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SciTech Lab server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start SciTech Lab server:', err);
  process.exit(1);
});
