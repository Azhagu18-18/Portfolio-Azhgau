import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import nodemailer from 'nodemailer';
import {
  buildClientAutoReplyEmail,
  buildOwnerNotificationEmail,
} from './emailTemplates.js';

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// Trust first proxy (needed on Render / Railway / Vercel / Nginx for accurate IP rate limiting)
app.set('trust proxy', 1);

// Security headers
app.use(helmet());

// Parse JSON with tight payload limit
app.use(express.json({ limit: '16kb' }));

// CORS configuration
const allowedOrigins = (process.env.ALLOWED_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Allow requests without Origin header (e.g. health checks, curl)
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error('Origin not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
  })
);

// Rate limiter for contact endpoint: max 5 submissions per IP per 15 minutes
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Too many messages sent from this IP. Please try again after 15 minutes.',
  },
});

// Simple HTML escaper to prevent injection inside notification emails
function escapeHtml(input) {
  return String(input)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function validateContactPayload(body) {
  const errors = {};
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';
  const website = typeof body?.website === 'string' ? body.website.trim() : '';

  if (!name) {
    errors.name = 'Please enter your name.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  } else if (name.length > 100) {
    errors.name = 'Name must be 100 characters or fewer.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!emailRegex.test(email) || email.length > 160) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!message) {
    errors.message = 'Please enter a message.';
  } else if (message.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  } else if (message.length > 2000) {
    errors.message = 'Message must be 2000 characters or fewer.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data: { name, email, message, website },
  };
}

function isResendConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO);
}

function isSmtpConfigured() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.CONTACT_TO
  );
}

function isMailConfigured() {
  return isResendConfigured() || isSmtpConfigured();
}

function createTransporter() {
  const port = Number(process.env.SMTP_PORT) || 465;
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : port === 465;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 12000,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

async function sendViaResend({ to, replyTo, subject, text, html }) {
  const from = process.env.RESEND_FROM || 'Portfolio Contact <onboarding@resend.dev>';
  const payload = {
    from,
    to: [to],
    subject,
    text,
    html,
  };
  if (replyTo) {
    payload.reply_to = replyTo;
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    signal: AbortSignal.timeout(12000),
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const body = await response.text().catch(() => '');
    throw new Error(`Resend API error ${response.status}: ${body.slice(0, 200)}`);
  }
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    mailConfigured: isMailConfigured(),
    provider: isResendConfigured() ? 'resend' : isSmtpConfigured() ? 'smtp' : 'none',
  });
});

// Contact form endpoint
app.post('/api/contact', contactLimiter, async (req, res) => {
  const { isValid, errors, data } = validateContactPayload(req.body);

  // Honeypot trap: bots often populate hidden "website" field.
  // Silently acknowledge without sending email.
  if (data.website) {
    return res.status(200).json({
      success: true,
      message: 'Thank you! Your message has been received.',
    });
  }

  if (!isValid) {
    return res.status(400).json({
      success: false,
      error: 'Please check the highlighted fields and try again.',
      fields: errors,
    });
  }

  if (!isMailConfigured()) {
    return res.status(503).json({
      success: false,
      error:
        'The email service is not configured yet. Please reach out directly via email or LinkedIn.',
    });
  }

  try {
    const safeName = escapeHtml(data.name);
    const safeEmail = escapeHtml(data.email);
    const safeMessage = escapeHtml(data.message).replace(/\n/g, '<br />');
    const receivedAt = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short',
    }) + ' IST';

    const ownerMail = buildOwnerNotificationEmail({
      rawName: data.name,
      rawEmail: data.email,
      safeName,
      safeEmail,
      safeMessage,
      receivedAt,
    });

    const autoReplyMail = buildClientAutoReplyEmail({
      rawName: data.name,
      safeName,
      safeMessage,
    });

    const useResend = isResendConfigured();
    const transporter = useResend ? null : createTransporter();

    // 1. Send executive notification email to portfolio owner (critical)
    if (useResend) {
      await sendViaResend({
        to: process.env.CONTACT_TO,
        replyTo: data.email,
        subject: ownerMail.subject,
        text: ownerMail.text,
        html: ownerMail.html,
      });
    } else {
      await transporter.sendMail({
        from: process.env.CONTACT_FROM || process.env.SMTP_USER,
        to: process.env.CONTACT_TO,
        replyTo: data.email,
        subject: ownerMail.subject,
        text: ownerMail.text,
        html: ownerMail.html,
      });
    }

    // 2. Send branded auto-reply confirmation to the visitor (best-effort, non-blocking)
    // Note: Resend's onboarding@resend.dev sandbox only delivers to the account owner's email
    // until a custom domain is verified and configured via RESEND_FROM.
    try {
      const sendingToOwnAddress =
        data.email.toLowerCase() === process.env.CONTACT_TO.toLowerCase();
      const usingSandboxFrom =
        !process.env.RESEND_FROM ||
        process.env.RESEND_FROM.includes('onboarding@resend.dev');

      if (!useResend || !usingSandboxFrom || sendingToOwnAddress) {
        if (useResend) {
          await sendViaResend({
            to: data.email,
            replyTo: process.env.CONTACT_TO,
            subject: autoReplyMail.subject,
            text: autoReplyMail.text,
            html: autoReplyMail.html,
          });
        } else {
          await transporter.sendMail({
            from: process.env.CONTACT_FROM || process.env.SMTP_USER,
            to: data.email,
            replyTo: process.env.CONTACT_TO,
            subject: autoReplyMail.subject,
            text: autoReplyMail.text,
            html: autoReplyMail.html,
          });
        }
      } else {
        console.info(
          '[contact] Auto-reply skipped for external recipient (verify a custom domain and set RESEND_FROM on Resend to enable).'
        );
      }
    } catch (replyErr) {
      console.warn('[contact] Auto-reply failed (owner email still sent):', replyErr.message);
    }

    return res.status(200).json({
      success: true,
      message: 'Message sent successfully. Thank you for reaching out!',
    });
  } catch (err) {
    console.error('[contact] Failed to send email:', err.message);
    return res.status(500).json({
      success: false,
      error:
        'Unable to send your message right now. Please try again shortly or email directly.',
    });
  }
});

// Unknown route handler
app.use((_req, res) => {
  res.status(404).json({ success: false, error: 'Route not found.' });
});

// Central error handler (e.g., CORS / malformed JSON)
app.use((err, _req, res, _next) => {
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, error: 'Invalid JSON payload.' });
  }
  if (err?.message === 'Origin not allowed by CORS') {
    return res.status(403).json({ success: false, error: 'Forbidden origin.' });
  }
  console.error('[server] Unexpected error:', err.message);
  return res.status(500).json({ success: false, error: 'Internal server error.' });
});

app.listen(PORT, () => {
  console.log(`Contact API server running on http://localhost:${PORT}`);
});
