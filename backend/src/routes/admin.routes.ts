import { Router } from 'express';
import {
  adminCreateCourse,
  adminCreateDomain,
  adminCreateReview,
  adminCreateSubdomain,
  adminDeleteCourse,
  adminDeleteDomain,
  adminDeleteInquiry,
  adminDeleteReview,
  adminDeleteSubdomain,
  adminGetStore,
  adminListInquiries,
  adminListReviews,
  adminLogin,
  adminLogout,
  adminOverview,
  adminUpdateAcademy,
  adminUpdateCourse,
  adminUpdateDivisions,
  adminUpdateDomain,
  adminUpdateInquiry,
  adminUpdateSubdomain,
} from '../controllers/admin.controller.js';
import { requireAdmin } from '../middleware/adminAuth.js';
import { createRateLimiter } from '../middleware/rateLimiter.js';

const router = Router();

const loginLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 15,
  message: 'Too many login attempts. Please wait 15 minutes and try again.',
});

// Public auth endpoints
router.post('/login', loginLimiter, adminLogin);
router.post('/logout', adminLogout);

// Protected Admin endpoints
router.use(requireAdmin);

router.get('/overview', adminOverview);
router.get('/store', adminGetStore);
router.put('/academy', adminUpdateAcademy);
router.put('/divisions', adminUpdateDivisions);

// Domains -> Sub-domains -> Courses CRUD
router.post('/domains', adminCreateDomain);
router.put('/domains/:domainId', adminUpdateDomain);
router.delete('/domains/:domainId', adminDeleteDomain);

router.post('/domains/:domainId/subdomains', adminCreateSubdomain);
router.put('/domains/:domainId/subdomains/:subdomainId', adminUpdateSubdomain);
router.delete('/domains/:domainId/subdomains/:subdomainId', adminDeleteSubdomain);

router.post(
  '/domains/:domainId/subdomains/:subdomainId/courses',
  adminCreateCourse
);
router.put(
  '/domains/:domainId/subdomains/:subdomainId/courses/:courseId',
  adminUpdateCourse
);
router.delete(
  '/domains/:domainId/subdomains/:subdomainId/courses/:courseId',
  adminDeleteCourse
);

// Enquiries management
router.get('/inquiries', adminListInquiries);
router.patch('/inquiries/:id', adminUpdateInquiry);
router.delete('/inquiries/:id', adminDeleteInquiry);

// Reviews moderation
router.get('/reviews', adminListReviews);
router.post('/reviews', adminCreateReview);
router.delete('/reviews/:id', adminDeleteReview);

export default router;
