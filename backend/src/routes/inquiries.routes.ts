import { Router } from 'express';
import { getInquiries, postInquiry } from '../controllers/inquiries.controller.js';

const router = Router();

router.get('/', getInquiries);
router.post('/', postInquiry);

export default router;
