import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Initialize Gemini API client
  const ai = new GoogleGenAI();

  // Contact inquiry route (mirrors Vercel serverless function /api/contact.js)
  app.post('/api/contact', (req, res) => {
    const { name, email, organisation, enquiryType, message } = req.body || {};
    const cleanName = typeof name === 'string' ? name.trim() : '';
    const cleanEmail = typeof email === 'string' ? email.trim() : '';
    const cleanMessage = typeof message === 'string' ? message.trim() : '';

    if (!cleanName || !cleanEmail || !cleanMessage) {
      return res.status(400).json({
        error: 'Missing required fields: name, email, and message are required.',
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res.status(400).json({ error: 'Invalid email address provided.' });
    }

    console.log(
      `[Contact Submission] Category: ${enquiryType || 'general'} | From: ${cleanName} <${cleanEmail}> | Org: ${organisation || 'N/A'}`
    );

    return res.status(200).json({
      success: true,
      message: 'Your inquiry has been received. Our team will review your message promptly.',
      receivedAt: new Date().toISOString(),
      referenceId: `INQ-${Date.now().toString(36).toUpperCase()}`,
    });
  });

  // High-fidelity AI Text-To-Speech Route
  app.post('/api/tts', async (req, res) => {
    try {
      const { text, voiceModel = 'adam', language = 'en' } = req.body;
      if (!text || typeof text !== 'string') {
        return res.status(400).json({ error: 'Text string is required' });
      }

      // Voice mapping:
      // Adam: Fenrir (deep, rich, masculine, authoritative narrator)
      // Puck: Charismatic, expressive storyteller
      // Charon: Deep, calm, reflective
      // Kore: Clear, warm, articulate
      let selectedVoiceName = 'Fenrir';
      if (voiceModel === 'puck') {
        selectedVoiceName = 'Puck';
      } else if (voiceModel === 'charon') {
        selectedVoiceName = 'Charon';
      } else if (voiceModel === 'kore') {
        selectedVoiceName = 'Kore';
      }

      const stylePrompt =
        voiceModel === 'adam'
          ? 'Deep, warm, resonant, authoritative narrative storyteller with a steady, captivating audiobook delivery'
          : 'Engaging, expressive, articulate biographical narrator';

      // Trim text to avoid exceeding single utterance limits
      const cleanText = text.trim().slice(0, 1500);

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: cleanText,
                speechMetadata: {
                  style: stylePrompt,
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: selectedVoiceName },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64Audio) {
        return res.status(500).json({ error: 'No audio generated from model' });
      }

      res.json({
        audioBase64: base64Audio,
        mimeType: 'audio/wav',
        voice: selectedVoiceName,
        voiceModel: voiceModel,
      });
    } catch (err: any) {
      console.error('TTS Generation error:', err);
      res.status(500).json({ error: err.message || 'TTS generation failed' });
    }
  });

  // Direct Book Cover Upload endpoint to store the user's exact uploaded book images
  app.post('/api/upload-book-cover', (req, res) => {
    try {
      const { bookId, base64Data } = req.body;
      if (!bookId || !base64Data) {
        return res.status(400).json({ error: 'bookId and base64Data are required' });
      }
      const cleanBase64 = base64Data.replace(/^data:image\/\w+;base64,/, '');
      const buffer = Buffer.from(cleanBase64, 'base64');
      const targetDir = path.join(__dirname, 'public', 'images', 'books');
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }
      const targetFile = path.join(targetDir, `${bookId}.jpg`);
      fs.writeFileSync(targetFile, buffer);
      console.log(`Saved exact book cover for ${bookId} at ${targetFile}`);
      res.json({ success: true, url: `/images/books/${bookId}.jpg` });
    } catch (err: any) {
      console.error('Book cover upload error:', err);
      res.status(500).json({ error: err.message || 'Failed to save book cover' });
    }
  });

  // Serve static files from public directory (images, videos, icons)
  app.use(express.static(path.join(__dirname, 'public')));

  const isProduction = process.env.NODE_ENV === 'production';
  if (!isProduction) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
