import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

function sanitizeString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      emailConfigured: Boolean(process.env.RESEND_API_KEY),
    });
  });

  app.post('/api/contact', async (req, res) => {
    const body = (req.body ?? {}) as ContactPayload;
    const name = sanitizeString(body.name, 120);
    const email = sanitizeString(body.email, 180);
    const subject = sanitizeString(body.subject, 200);
    const message = sanitizeString(body.message, 4000);

    const errors: Record<string, string> = {};
    if (name.length < 2) errors.name = 'Please enter your name (at least 2 characters).';
    if (!EMAIL_REGEX.test(email)) errors.email = 'Please enter a valid email address.';
    if (subject.length < 3) errors.subject = 'Please enter a subject (at least 3 characters).';
    if (message.length < 10) errors.message = 'Please enter a message (at least 10 characters).';

    if (Object.keys(errors).length > 0) {
      res.status(400).json({
        ok: false,
        delivered: false,
        errors,
        error: 'Validation failed. Please check the highlighted fields.',
      });
      return;
    }

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = (process.env.CONTACT_TO_EMAIL || 'aadityasinghnegi1005@gmail.com').trim();

    if (!resendApiKey) {
      res.status(200).json({
        ok: true,
        delivered: false,
        configured: false,
        message:
          'No email relay service is configured yet. Use the direct email link below to send your message to Aditya.',
      });
      return;
    }

    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Portfolio Contact <onboarding@resend.dev>',
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
        }),
      });

      if (!response.ok) {
        res.status(502).json({
          ok: false,
          delivered: false,
          configured: true,
          error:
            'The email relay could not deliver this message right now. Please use the direct email link instead.',
        });
        return;
      }

      res.status(200).json({
        ok: true,
        delivered: true,
        configured: true,
        message: 'Your message has been delivered to Aditya.',
      });
    } catch {
      res.status(502).json({
        ok: false,
        delivered: false,
        configured: true,
        error:
          'Unable to reach the email service right now. Please send directly via the email link below.',
      });
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, allowedHosts: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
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
