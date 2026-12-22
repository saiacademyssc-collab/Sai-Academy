import type { NextFunction, Request, Response } from 'express';
import { verifySession } from '../services/auth.service.js';

export async function requireAdmin(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      res.status(401).json({
        error: {
          code: 'UNAUTHORIZED',
          message: 'Admin authentication required.',
        },
      });
      return;
    }

    const token = header.slice('Bearer '.length).trim();
    const session = await verifySession(token);
    if (!session) {
      res.status(401).json({
        error: {
          code: 'SESSION_EXPIRED',
          message: 'Invalid or expired admin session. Please log in again.',
        },
      });
      return;
    }

    next();
  } catch (err) {
    next(err);
  }
}
