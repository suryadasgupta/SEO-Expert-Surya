import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { INITIAL_PROJECTS } from './src/data/projects.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

function getBaseUrl(req: express.Request): string {
  const configured = process.env.APP_URL;
  if (configured && configured !== 'MY_APP_URL') {
    return configured.replace(/\/$/, '');
  }
  const proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
  const host = req.headers['x-forwarded-host'] || req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
  );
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
    res.json({
      configured: isSmtpConfigured(),
      recipient: process.env.ADMIN_NOTIFICATION_EMAIL || 'suryadasgupta2021@gmail.com',
    });
  });

  // Contact notification endpoint (called after Firestore persistence)
  app.post('/api/contact', async (req, res) => {
    const {
      submissionId,
      fullName,
      businessName,
      email,
      phone,
      websiteUrl,
      country,
      serviceRequired,
      monthlyBudget,
      projectDescription,
    } = req.body || {};

    if (!fullName || !email || !phone || !projectDescription) {
      res.status(400).json({
        ok: false,
        emailSent: false,
        message: 'Missing required enquiry fields.',
      });
      return;
    }

    if (!isSmtpConfigured()) {
      res.json({
        ok: true,
        emailSent: false,
        configured: false,
        message:
          'Your enquiry was saved securely in Firestore. Server SMTP email alerts are not configured yet; message Surya on WhatsApp (+91 9804249049) for immediate attention.',
      });
      return;
    }

    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const recipient = process.env.ADMIN_NOTIFICATION_EMAIL || 'suryadasgupta2021@gmail.com';
      await transporter.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to: recipient,
        replyTo: String(email),
        subject: `New SEO Enquiry: ${String(fullName)} (${String(serviceRequired || 'SEO')})`,
        text: [
          `Submission ID: ${String(submissionId || 'N/A')}`,
          `Name: ${String(fullName)}`,
          `Business: ${String(businessName || 'Not provided')}`,
          `Email: ${String(email)}`,
          `Phone: ${String(phone)}`,
          `Website: ${String(websiteUrl || 'Not provided')}`,
          `Country: ${String(country || 'Not provided')}`,
          `Service: ${String(serviceRequired || 'Not provided')}`,
          `Budget: ${String(monthlyBudget || 'Not provided')}`,
          '',
          'Project Description:',
          String(projectDescription),
        ].join('\n'),
      });

      res.json({
        ok: true,
        emailSent: true,
        configured: true,
        message: 'Your enquiry was saved and an email notification was sent to Surya.',
      });
    } catch (error) {
      console.error('SMTP email error:', error);
      res.json({
        ok: true,
        emailSent: false,
        configured: true,
        message:
          'Your enquiry was saved securely in Firestore, though the automated email alert could not be dispatched.',
      });
    }
  });

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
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

void startServer();
