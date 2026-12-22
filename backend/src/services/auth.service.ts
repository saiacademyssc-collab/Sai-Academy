import { randomBytes, timingSafeEqual } from 'node:crypto';
import { env } from '../config/env.js';

interface SessionEntry {
  username: string;
  expiresAt: number;
}

const sessions = new Map<string, SessionEntry>();

function safeCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export function authenticateAdmin(
  username: string,
  password: string
): { token: string; username: string; expiresAt: string } | null {
  const userOk = safeCompare(username, env.adminUsername);
  const passOk = safeCompare(password, env.adminPassword);

  if (!userOk || !passOk) return null;

  const token = randomBytes(32).toString('hex');
  const expiresAt = Date.now() + env.adminSessionTtlMs;
  sessions.set(token, { username: env.adminUsername, expiresAt });

  return {
    token,
    username: env.adminUsername,
    expiresAt: new Date(expiresAt).toISOString(),
  };
}

export function verifySession(token: string): SessionEntry | null {
  const entry = sessions.get(token);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    sessions.delete(token);
    return null;
  }
  return entry;
}

export function revokeSession(token: string): void {
  sessions.delete(token);
}
