import { Router } from 'express';
import { getInquiries, postInquiry } from '../controllers/inquiries.controller.js';
import { requireAdmin } from '../middleware/adminAuth.js';
import { createRateLimiter } from '../middleware/rateLimiter.js';

const router = Router();

const inquiryLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  max: 20,
  message: 'Too many enquiries submitted. Please try again shortly.',
});

// Public submission
router.post('/', inquiryLimiter, postInquiry);

// Reading inquiries requires admin authentication in production
router.get('/', requireAdmin, getInquiries);

export default router;
