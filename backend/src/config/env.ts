import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const backendRoot = path.resolve(__dirname, '../..');

function parseOrigins(raw?: string): string[] {
  if (!raw || raw.trim() === '') {
    return [
      'http://localhost:5173',
      'http://127.0.0.1:5173',
      'http://localhost:4173',
      'http://127.0.0.1:4173',
    ];
  }
  return raw
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
}

const parsedPort = Number.parseInt(process.env.PORT ?? '5000', 10);
const parsedSessionHours = Number.parseInt(
  process.env.ADMIN_SESSION_HOURS ?? '24',
  10
);

export const env = {
  port: Number.isNaN(parsedPort) ? 5000 : parsedPort,
  nodeEnv: process.env.NODE_ENV ?? 'development',
  corsOrigins: parseOrigins(process.env.CORS_ORIGIN),
  allowPagesDev:
    (process.env.ALLOW_PAGES_DEV ?? 'true').toLowerCase() === 'true',
  whatsappNumber: process.env.WHATSAPP_NUMBER ?? '919443187730',
  backendRoot,
  adminDir: path.join(backendRoot, 'admin'),
  dataDir: process.env.DATA_DIR
    ? path.resolve(backendRoot, process.env.DATA_DIR)
    : path.join(backendRoot, 'data'),
  adminUsername: process.env.ADMIN_USERNAME ?? 'admin',
  adminPassword: process.env.ADMIN_PASSWORD ?? 'saiacademy2001',
  adminSessionTtlMs:
    (Number.isNaN(parsedSessionHours) ? 24 : parsedSessionHours) *
    60 *
    60 *
    1000,
};
