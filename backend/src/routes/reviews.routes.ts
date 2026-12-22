import { Router } from 'express';
import { getReviews, postReview } from '../controllers/reviews.controller.js';
import { createRateLimiter } from '../middleware/rateLimiter.js';

const router = Router();

const reviewLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many review submissions. Please try again shortly.',
});

router.get('/', getReviews);
router.post('/', reviewLimiter, postReview);

export default router;
