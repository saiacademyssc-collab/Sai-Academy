import type { NextFunction, Request, Response } from 'express';
import { ValidationError } from '../services/inquiry.service.js';
import { NotFoundError } from '../services/store.service.js';
import type { ApiErrorResponse } from '../types/academy.js';

export function notFoundHandler(req: Request, res: Response): void {
  const payload: ApiErrorResponse = {
    error: {
      code: 'NOT_FOUND',
      message: `Route ${req.method} ${req.originalUrl} not found`,
    },
  };
  res.status(404).json(payload);
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof ValidationError) {
    const payload: ApiErrorResponse = {
      error: {
        code: 'VALIDATION_ERROR',
        message: err.message,
        details: err.details,
      },
    };
    res.status(400).json(payload);
    return;
  }

  if (err instanceof NotFoundError) {
    const payload: ApiErrorResponse = {
      error: {
        code: 'NOT_FOUND',
        message: err.message,
      },
    };
    res.status(404).json(payload);
    return;
  }

  if (err instanceof SyntaxError && 'body' in err) {
    const payload: ApiErrorResponse = {
      error: {
        code: 'INVALID_JSON',
        message: 'Malformed JSON request body.',
      },
    };
    res.status(400).json(payload);
    return;
  }

  const errObj = err as { code?: number; name?: string; message?: string };
  if (errObj?.code === 11000) {
    res.status(409).json({
      error: {
        code: 'DUPLICATE_RECORD',
        message: 'A record with this unique identifier already exists.',
      },
    });
    return;
  }

  if (errObj?.name === 'ValidationError' && errObj.message) {
    res.status(400).json({
      error: {
        code: 'VALIDATION_ERROR',
        message: errObj.message,
      },
    });
    return;
  }

  const message =
    err instanceof Error ? err.message : 'An unexpected server error occurred.';
  if (message.includes('already exists')) {
    res.status(409).json({ error: { code: 'CONFLICT', message } });
    return;
  }

  console.error('[api-error]', err);

  const payload: ApiErrorResponse = {
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected server error occurred.',
    },
  };
  res.status(500).json(payload);
}
