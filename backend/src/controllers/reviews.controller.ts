import type { NextFunction, Request, Response } from 'express';
import { createReview, listReviews } from '../services/review.service.js';

export async function getReviews(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const data = await listReviews();
    res.json(data);
  } catch (err) {
    next(err);
  }
}

export async function postReview(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const result = await createReview(req.body);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
}
