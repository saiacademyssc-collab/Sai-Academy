import type { NextFunction, Request, Response } from 'express';
import { getAcademyOverview } from '../services/catalog.service.js';

export async function getAcademy(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    res.json(await getAcademyOverview());
  } catch (err) {
    next(err);
  }
}
