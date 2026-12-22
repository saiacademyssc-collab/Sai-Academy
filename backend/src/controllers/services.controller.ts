import type { NextFunction, Request, Response } from 'express';
import { getDesignServices } from '../services/catalog.service.js';

export async function listServices(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const services = await getDesignServices();
    res.json({
      services,
      total: services.length,
    });
  } catch (err) {
    next(err);
  }
}
