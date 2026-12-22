import cors from 'cors';
import express from 'express';
import path from 'node:path';
import { env } from './config/env.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { requestLogger } from './middleware/requestLogger.js';
import apiRoutes from './routes/index.js';

export function createApp() {
  const app = express();

  // Respect Cloudflare / cloud reverse-proxy forwarding headers
  app.set('trust proxy', 1);
  // Prevent stale 304/edge caching so Admin edits appear immediately on the frontend
  app.set('etag', false);
  app.disable('x-powered-by');
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin) {
          callback(null, true);
          return;
        }
        if (env.corsOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        if (env.allowCloudflareOrigins) {
          try {
            const parsed = new URL(origin);
            if (
              parsed.protocol === 'https:' &&
              (parsed.hostname.endsWith('.pages.dev') ||
                parsed.hostname.endsWith('.workers.dev'))
            ) {
              callback(null, true);
              return;
            }
          } catch {
            // Invalid origin URL; fall through to deny
          }
        }
        callback(null, false);
      },
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    })
  );

  app.use(express.json({ limit: '500kb' }));
  app.use(requestLogger);

  // Organized Admin Portal served directly from backend/admin/
  app.use('/admin', express.static(env.adminDir));
  app.get('/admin', (_req, res) => {
    res.sendFile(path.join(env.adminDir, 'index.html'));
  });

  app.get('/', (_req, res) => {
    res.redirect('/admin');
  });

  app.get('/api/v1', (_req, res) => {
    res.json({
      name: 'SAI Academy API & Admin Portal',
      version: '3.0.0',
      adminPortal: '/admin',
      docs: '/api/v1/health',
      endpoints: [
        'GET /admin',
        'GET /api/v1/health',
        'GET /api/v1/academy',
        'GET /api/v1/domains (and /courses)',
        'GET /api/v1/services',
        'GET /api/v1/reviews',
        'POST /api/v1/reviews',
        'POST /api/v1/inquiries',
        'POST /api/v1/admin/login',
        'GET /api/v1/admin/overview',
        'GET /api/v1/admin/store',
        'PUT /api/v1/admin/academy',
        'CRUD /api/v1/admin/domains/:domainId/subdomains/:subdomainId/courses/:courseId',
        'GET/PATCH/DELETE /api/v1/admin/inquiries',
        'GET/POST/DELETE /api/v1/admin/reviews',
      ],
    });
  });

  app.use('/api/v1', (_req, res, next) => {
    res.setHeader(
      'Cache-Control',
      'no-store, no-cache, must-revalidate, proxy-revalidate'
    );
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    next();
  });

  app.use('/api/v1', apiRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
