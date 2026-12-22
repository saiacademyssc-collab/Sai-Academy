import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { env } from '../config/env.js';
import { AdminSessionModel } from '../models/session.model.js';

function hashToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

function safeCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export async function authenticateAdmin(
  username: string,
  password: string
): Promise<{ token: string; username: string; expiresAt: string } | null> {
  const userOk = safeCompare(username, env.adminUsername);
  const passOk = safeCompare(password, env.adminPassword);

  if (!userOk || !passOk) return null;

  const token = randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + env.adminSessionTtlMs);

  await AdminSessionModel.create({
    tokenHash: hashToken(token),
    username: env.adminUsername,
    expiresAt,
  });

  return {
    token,
    username: env.adminUsername,
    expiresAt: expiresAt.toISOString(),
  };
}

export async function verifySession(
  token: string
): Promise<{ username: string; expiresAt: Date } | null> {
  const tokenHash = hashToken(token);
  const entry = await AdminSessionModel.findOne({ tokenHash }).lean();
  if (!entry) return null;

  if (Date.now() > new Date(entry.expiresAt).getTime()) {
    await AdminSessionModel.deleteOne({ tokenHash });
    return null;
  }

  return {
    username: entry.username,
    expiresAt: new Date(entry.expiresAt),
  };
}

export async function revokeSession(token: string): Promise<void> {
  await AdminSessionModel.deleteOne({ tokenHash: hashToken(token) });
}
