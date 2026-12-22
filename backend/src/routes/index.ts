import { Router } from 'express';
import academyRoutes from './academy.routes.js';
import adminRoutes from './admin.routes.js';
import coursesRoutes from './courses.routes.js';
import inquiriesRoutes from './inquiries.routes.js';
import reviewsRoutes from './reviews.routes.js';
import servicesRoutes from './services.routes.js';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'sai-academy-backend',
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

router.use('/academy', academyRoutes);
router.use('/courses', coursesRoutes);
router.use('/domains', coursesRoutes);
router.use('/services', servicesRoutes);
router.use('/reviews', reviewsRoutes);
router.use('/inquiries', inquiriesRoutes);
router.use('/admin', adminRoutes);

export default router;
