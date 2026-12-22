import type { NextFunction, Request, Response } from 'express';
import { getDomains } from '../services/catalog.service.js';

export async function listCourses(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const domain =
      typeof req.query.domain === 'string' ? req.query.domain : undefined;
    const subdomain =
      typeof req.query.subdomain === 'string' ? req.query.subdomain : undefined;
    const query = typeof req.query.q === 'string' ? req.query.q : undefined;

    res.json(await getDomains({ domain, subdomain, query }));
  } catch (err) {
    next(err);
  }
}
