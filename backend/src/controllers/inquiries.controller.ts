import type { NextFunction, Request, Response } from 'express';
import {
  createInquiry,
  listInquiries,
} from '../services/inquiry.service.js';

export async function getInquiries(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const inquiries = await listInquiries();
    res.json({
      inquiries,
      total: inquiries.length,
    });
  } catch (err) {
    next(err);
  }
}

export async function postInquiry(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const result = await createInquiry(req.body);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
}
