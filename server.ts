import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import http from 'http';
import nodemailer, { type Transporter } from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { INITIAL_PROJECTS } from './src/data/projects.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const DEFAULT_NOTIFICATION_EMAIL = 'suryadasgupta2021@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

let firebaseApiKey = '';
try {
  const cfgPath = path.resolve(__dirname, 'firebase-applet-config.json');
  if (fs.existsSync(cfgPath)) {
    const parsedCfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8')) as { apiKey?: string };
    firebaseApiKey = parsedCfg.apiKey || '';
  }
} catch {
  firebaseApiKey = '';
}

function getBaseUrl(req: express.Request): string {
  const configured = process.env.APP_URL;
  if (configured && configured !== 'MY_APP_URL') {
    return configured.replace(/\/$/, '');
  }
  const proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
  const host = req.headers['x-forwarded-host'] || req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

function sanitizeHeaderText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\0]+/g, ' ').trim().slice(0, maxLen);
}

function sanitizeBodyText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\0/g, '').trim().slice(0, maxLen);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function validateOptionalHttpUrl(value: unknown): { valid: boolean; value: string } {
  if (typeof value !== 'string' || !value.trim()) {
    return { valid: true, value: '' };
  }
  const trimmed = value.trim().slice(0, 300);
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return { valid: false, value: '' };
    }
    return { valid: true, value: parsed.href };
  } catch {
    return { valid: false, value: '' };
  }
}

function getNotificationRecipient(): string {
  const configured = sanitizeHeaderText(process.env.ADMIN_NOTIFICATION_EMAIL, 160);
  if (configured && EMAIL_REGEX.test(configured)) {
    return configured;
  }
  return DEFAULT_NOTIFICATION_EMAIL;
}

type MailProviderKind = 'gmail' | 'smtp' | 'resend' | 'none';

interface EmailProviderSummary {
  configured: boolean;
  provider: MailProviderKind;
  recipient: string;
}

function getEmailProviderSummary(): EmailProviderSummary {
  const recipient = getNotificationRecipient();
  if (process.env.RESEND_API_KEY?.trim()) {
    return { configured: true, provider: 'resend', recipient };
  }
  if (process.env.GMAIL_APP_PASSWORD?.trim()) {
    return { configured: true, provider: 'gmail', recipient };
  }
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim();
  if (smtpUser && smtpPass && (smtpHost || smtpUser.toLowerCase().endsWith('@gmail.com'))) {
    return {
      configured: true,
      provider: smtpHost ? 'smtp' : 'gmail',
      recipient,
    };
  }
  return { configured: false, provider: 'none', recipient };
}

function createMailTransporter(): {
  transporter: Transporter;
  fromAddress: string;
} {
  const recipient = getNotificationRecipient();
  const gmailPass = process.env.GMAIL_APP_PASSWORD?.trim();
  const gmailUser =
    sanitizeHeaderText(process.env.GMAIL_USER, 160) ||
    sanitizeHeaderText(process.env.SMTP_USER, 160) ||
    recipient;

  if (gmailPass) {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });
    const fromAddress =
      sanitizeHeaderText(process.env.SMTP_FROM, 200) ||
      `"SEO Expert Surya Website" <${gmailUser}>`;
    return { transporter, fromAddress };
  }

  const smtpUser = sanitizeHeaderText(process.env.SMTP_USER, 160);
  const smtpPass = process.env.SMTP_PASS || '';
  const smtpHost =
    sanitizeHeaderText(process.env.SMTP_HOST, 160) ||
    (smtpUser.toLowerCase().endsWith('@gmail.com') ? 'smtp.gmail.com' : '');
  const port = Number(process.env.SMTP_PORT) || (smtpHost === 'smtp.gmail.com' ? 465 : 587);
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : port === 465;

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port,
    secure,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });
  const fromAddress =
    sanitizeHeaderText(process.env.SMTP_FROM, 200) ||
    `"SEO Expert Surya Website" <${smtpUser}>`;
  return { transporter, fromAddress };
}

interface ValidatedEnquiry {
  submissionId: string;
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  websiteUrl: string;
  country: string;
  serviceRequired: string;
  monthlyBudget: string;
  projectDescription: string;
}

async function dispatchConsultationEmail(enquiry: ValidatedEnquiry): Promise<void> {
  const summary = getEmailProviderSummary();
  if (!summary.configured) {
    throw new Error('Email provider is not configured on the server.');
  }

  const subject = `[SEO Consultation Enquiry] ${enquiry.fullName} — ${enquiry.serviceRequired || 'SEO Consultation'}`;
  const submittedAt = new Date().toISOString();

  const textBody = [
    'New SEO Consultation Enquiry — SEO Expert Surya',
    '================================================',
    `Submission ID: ${enquiry.submissionId || 'N/A'}`,
    `Submitted At: ${submittedAt}`,
    `Full Name: ${enquiry.fullName}`,
    `Business / Practice: ${enquiry.businessName || 'Not provided'}`,
    `Email: ${enquiry.email}`,
    `Phone / WhatsApp: ${enquiry.phone}`,
    `Website URL: ${enquiry.websiteUrl || 'Not provided'}`,
    `Country / Target Market: ${enquiry.country || 'Not provided'}`,
    `Service Required: ${enquiry.serviceRequired || 'Not provided'}`,
    `Monthly Budget: ${enquiry.monthlyBudget || 'Not provided'}`,
    '',
    'Project Description:',
    enquiry.projectDescription,
  ].join('\n');

  const safeWebsiteHtml = enquiry.websiteUrl
    ? `<a href="${escapeHtml(enquiry.websiteUrl)}" style="color:#1d4ed8;text-decoration:underline;">${escapeHtml(enquiry.websiteUrl)}</a>`
    : 'Not provided';

  const htmlBody = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;color:#0f172a;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;">
      <div style="background:#020617;color:#ffffff;padding:20px 24px;">
        <p style="margin:0;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#60a5fa;font-weight:bold;">SEO Expert Surya</p>
        <h1 style="margin:6px 0 0;font-size:20px;font-weight:700;">New SEO Consultation Enquiry</h1>
      </div>
      <div style="padding:24px;background:#ffffff;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr><td style="padding:8px 0;color:#64748b;width:170px;"><strong>Submission ID</strong></td><td style="padding:8px 0;font-family:monospace;">${escapeHtml(enquiry.submissionId || 'N/A')}</td></tr>
          <tr><td style="padding:8px 0;color:#64748b;"><strong>Full Name</strong></td><td style="padding:8px 0;">${escapeHtml(enquiry.fullName)}</td></tr>
          <tr><td style="padding:8px 0;color:#64748b;"><strong>Business Name</strong></td><td style="padding:8px 0;">${escapeHtml(enquiry.businessName || 'Not provided')}</td></tr>
          <tr><td style="padding:8px 0;color:#64748b;"><strong>Email</strong></td><td style="padding:8px 0;"><a href="mailto:${escapeHtml(enquiry.email)}" style="color:#1d4ed8;">${escapeHtml(enquiry.email)}</a></td></tr>
          <tr><td style="padding:8px 0;color:#64748b;"><strong>Phone / WhatsApp</strong></td><td style="padding:8px 0;">${escapeHtml(enquiry.phone)}</td></tr>
          <tr><td style="padding:8px 0;color:#64748b;"><strong>Website URL</strong></td><td style="padding:8px 0;">${safeWebsiteHtml}</td></tr>
          <tr><td style="padding:8px 0;color:#64748b;"><strong>Target Market</strong></td><td style="padding:8px 0;">${escapeHtml(enquiry.country || 'Not provided')}</td></tr>
          <tr><td style="padding:8px 0;color:#64748b;"><strong>Service Required</strong></td><td style="padding:8px 0;font-weight:600;">${escapeHtml(enquiry.serviceRequired || 'Not provided')}</td></tr>
          <tr><td style="padding:8px 0;color:#64748b;"><strong>Monthly Budget</strong></td><td style="padding:8px 0;">${escapeHtml(enquiry.monthlyBudget || 'Not provided')}</td></tr>
        </table>
        <div style="margin-top:20px;padding:16px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;">
          <p style="margin:0 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:0.05em;color:#475569;"><strong>Project Description</strong></p>
          <p style="margin:0;font-size:14px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(enquiry.projectDescription)}</p>
        </div>
        <p style="margin:18px 0 0;font-size:12px;color:#64748b;">Reply directly to this email to respond to ${escapeHtml(enquiry.fullName)} (${escapeHtml(enquiry.email)}).</p>
      </div>
    </div>
  `;

  if (summary.provider === 'resend') {
    const resendKey = process.env.RESEND_API_KEY?.trim() || '';
    const resendFrom =
      sanitizeHeaderText(process.env.SMTP_FROM, 200) ||
      'SEO Expert Surya <onboarding@resend.dev>';
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: resendFrom,
        to: [summary.recipient],
        reply_to: enquiry.email,
        subject,
        text: textBody,
        html: htmlBody,
      }),
    });
    if (!resp.ok) {
      const errBody = await resp.text().catch(() => '');
      throw new Error(`Resend API returned ${resp.status}: ${errBody.slice(0, 200)}`);
    }
    return;
  }

  const { transporter, fromAddress } = createMailTransporter();
  await transporter.sendMail({
    from: fromAddress,
    to: summary.recipient,
    replyTo: `${enquiry.fullName} <${enquiry.email}>`,
    subject,
    text: textBody,
    html: htmlBody,
  });
}

// Simple per-IP sliding-window rate limiter for public contact endpoint
const contactRateBuckets = new Map<string, number[]>();
function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const maxRequests = 8;
  const timestamps = (contactRateBuckets.get(ip) || []).filter((t) => now - t < windowMs);
  if (timestamps.length >= maxRequests) {
    contactRateBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  contactRateBuckets.set(ip, timestamps);
  return false;
}

async function verifyAdminFirebaseToken(authHeader: string | undefined): Promise<{
  ok: boolean;
  email?: string;
  reason?: string;
}> {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { ok: false, reason: 'Missing Bearer token.' };
  }
  const idToken = authHeader.slice(7).trim();
  if (!idToken || !firebaseApiKey) {
    return { ok: false, reason: 'Authentication verifier unavailable.' };
  }

  try {
    const resp = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebaseApiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      }
    );
    if (!resp.ok) {
      return { ok: false, reason: 'Invalid or expired Firebase token.' };
    }
    const data = (await resp.json()) as {
      users?: Array<{ email?: string; emailVerified?: boolean }>;
    };
    const user = data.users?.[0];
    if (
      !user?.email ||
      !user.emailVerified ||
      user.email.toLowerCase() !== DEFAULT_NOTIFICATION_EMAIL.toLowerCase()
    ) {
      return { ok: false, reason: 'Administrator email verification failed.' };
    }
    return { ok: true, email: user.email };
  } catch {
    return { ok: false, reason: 'Unable to verify administrator session.' };
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '100kb' }));

  // Technical SEO: robots.txt
  app.get('/robots.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /admin',
        'Disallow: /api/',
        '',
        `Sitemap: ${baseUrl}/sitemap.xml`,
      ].join('\n')
    );
  });

  // Technical SEO: Dynamic XML Sitemap
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const staticRoutes = [
      '/',
      '/about',
      '/services',
      '/portfolio',
      '/case-studies',
      '/contact',
      '/privacy-policy',
      '/terms',
    ];
    const caseStudyRoutes = INITIAL_PROJECTS.map((p) => `/case-studies/${p.slug}`);
    const allRoutes = [...staticRoutes, ...caseStudyRoutes];
    const lastMod = new Date().toISOString().split('T')[0];

    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...allRoutes.map(
        (route) =>
          `  <url>\n    <loc>${baseUrl}${route}</loc>\n    <lastmod>${lastMod}</lastmod>\n    <changefreq>${
            route === '/' || route === '/portfolio' ? 'weekly' : 'monthly'
          }</changefreq>\n  </url>`
      ),
      '</urlset>',
    ].join('\n');

    res.type('application/xml').send(xml);
  });

  // Contact notification status check
  app.get('/api/contact/status', (_req, res) => {
    res.json(getEmailProviderSummary());
  });

  // Authenticated Admin email verification test route
  app.post('/api/contact/test', async (req, res) => {
    const authResult = await verifyAdminFirebaseToken(req.headers.authorization);
    if (!authResult.ok) {
      res.status(401).json({ ok: false, message: authResult.reason || 'Unauthorized' });
      return;
    }

    const summary = getEmailProviderSummary();
    if (!summary.configured) {
      res.status(400).json({
        ok: false,
        configured: false,
        recipient: summary.recipient,
        message:
          'Add GMAIL_APP_PASSWORD (or SMTP_HOST/SMTP_USER/SMTP_PASS, or RESEND_API_KEY) to your server environment secrets to activate automated email delivery.',
      });
      return;
    }

    try {
      await dispatchConsultationEmail({
        submissionId: `test_${Date.now()}`,
        fullName: 'SEO Expert Surya Test Verification',
        businessName: 'SEO Expert Surya Website',
        email: summary.recipient,
        phone: '+91 9804249049',
        websiteUrl: 'https://seoexpertsurya.com',
        country: 'India / International',
        serviceRequired: 'Email Notification Verification',
        monthlyBudget: 'N/A',
        projectDescription:
          'This is a live verification email confirming that consultation enquiries submitted on your website are securely delivered to suryadasgupta2021@gmail.com.',
      });

      res.json({
        ok: true,
        configured: true,
        provider: summary.provider,
        recipient: summary.recipient,
        message: `Test notification delivered successfully to ${summary.recipient}.`,
      });
    } catch (error) {
      console.error('Test email dispatch failed:', error);
      res.status(502).json({
        ok: false,
        configured: true,
        recipient: summary.recipient,
        message:
          error instanceof Error
            ? `Email transport failed: ${error.message}`
            : 'Email transport failed. Verify your Gmail App Password or SMTP credentials.',
      });
    }
  });

  // Contact notification endpoint (called after Firestore persistence)
  app.post('/api/contact', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        emailSent: false,
        message: 'Too many enquiry requests from this connection. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const submissionId = sanitizeHeaderText(body.submissionId, 80);
    const fullName = sanitizeHeaderText(body.fullName, 120);
    const businessName = sanitizeHeaderText(body.businessName, 160);
    const email = sanitizeHeaderText(body.email, 160);
    const phone = sanitizeHeaderText(body.phone, 40);
    const country = sanitizeHeaderText(body.country, 100);
    const serviceRequired = sanitizeHeaderText(body.serviceRequired, 120);
    const monthlyBudget = sanitizeHeaderText(body.monthlyBudget, 80);
    const projectDescription = sanitizeBodyText(body.projectDescription, 3000);
    const websiteCheck = validateOptionalHttpUrl(body.websiteUrl);

    if (
      fullName.length < 2 ||
      !EMAIL_REGEX.test(email) ||
      !/^[+\d\s().-]{6,40}$/.test(phone) ||
      projectDescription.length < 10
    ) {
      res.status(400).json({
        ok: false,
        emailSent: false,
        message: 'Please provide valid name, email, phone number, and project details.',
      });
      return;
    }

    if (!websiteCheck.valid) {
      res.status(400).json({
        ok: false,
        emailSent: false,
        message: 'Website URL must start with http:// or https://.',
      });
      return;
    }

    const summary = getEmailProviderSummary();
    if (!summary.configured) {
      res.json({
        ok: true,
        emailSent: false,
        configured: false,
        recipient: summary.recipient,
        message: `Your SEO consultation enquiry has been saved securely for Surya Kanta Dasgupta (${summary.recipient}). For immediate assistance, you can also message Surya directly on WhatsApp (+91 9804249049).`,
      });
      return;
    }

    try {
      await dispatchConsultationEmail({
        submissionId,
        fullName,
        businessName,
        email,
        phone,
        websiteUrl: websiteCheck.value,
        country,
        serviceRequired,
        monthlyBudget,
        projectDescription,
      });

      res.json({
        ok: true,
        emailSent: true,
        configured: true,
        provider: summary.provider,
        recipient: summary.recipient,
        message: `Your SEO consultation enquiry was sent securely to ${summary.recipient} and saved for review.`,
      });
    } catch (error) {
      console.error('Consultation email dispatch error:', error);
      res.json({
        ok: true,
        emailSent: false,
        configured: true,
        recipient: summary.recipient,
        message: `Your SEO consultation enquiry has been saved securely for Surya Kanta Dasgupta (${summary.recipient}). For immediate assistance, you can also message Surya directly on WhatsApp (+91 9804249049).`,
      });
    }
  });

  const httpServer = http.createServer(app);

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        allowedHosts: true,
        ws: {
          server: httpServer,
        },
      },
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

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
