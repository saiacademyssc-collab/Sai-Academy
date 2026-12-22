import type { NextFunction, Request, Response } from 'express';
import {
  authenticateAdmin,
  revokeSession,
} from '../services/auth.service.js';
import {
  deleteInquiry,
  listInquiries,
  updateInquiryStatus,
} from '../services/inquiry.service.js';
import {
  createReview,
  deleteReview,
  listReviewsForAdmin,
} from '../services/review.service.js';
import {
  createCourse,
  createDomain,
  createSubdomain,
  deleteCourse,
  deleteDomain,
  deleteSubdomain,
  getStore,
  updateAcademyInfo,
  updateCourse,
  updateDivisions,
  updateDomain,
  updateSubdomain,
} from '../services/store.service.js';

function param(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] ?? '' : value ?? '';
}

export async function adminLogin(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { username = '', password = '' } = req.body ?? {};
    const session = await authenticateAdmin(String(username), String(password));
    if (!session) {
      res.status(401).json({
        error: {
          code: 'INVALID_CREDENTIALS',
          message: 'Invalid username or password.',
        },
      });
      return;
    }
    res.json(session);
  } catch (err) {
    next(err);
  }
}

export async function adminLogout(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const header = req.headers.authorization;
    if (header?.startsWith('Bearer ')) {
      await revokeSession(header.slice('Bearer '.length).trim());
    }
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}

export async function adminOverview(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const [store, inquiries, reviews] = await Promise.all([
      getStore(),
      listInquiries(),
      listReviewsForAdmin(),
    ]);

    const totalSubdomains = store.domains.reduce(
      (sum, d) => sum + d.subdomains.length,
      0
    );
    const totalCourses = store.domains.reduce(
      (sum, d) =>
        sum + d.subdomains.reduce((inner, sd) => inner + sd.courses.length, 0),
      0
    );

    res.json({
      stats: {
        domains: store.domains.length,
        subdomains: totalSubdomains,
        courses: totalCourses,
        inquiries: inquiries.length,
        newInquiries: inquiries.filter((i) => i.status === 'new').length,
        reviews: reviews.totalVotes,
        averageRating: reviews.averageRating,
      },
      updatedAt: store.updatedAt,
    });
  } catch (err) {
    next(err);
  }
}

export async function adminGetStore(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    res.json(await getStore());
  } catch (err) {
    next(err);
  }
}

export async function adminUpdateAcademy(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const info = await updateAcademyInfo(req.body ?? {});
    res.json({ info });
  } catch (err) {
    next(err);
  }
}

export async function adminUpdateDivisions(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const divisions = await updateDivisions(req.body?.divisions ?? []);
    res.json({ divisions });
  } catch (err) {
    next(err);
  }
}

export async function adminCreateDomain(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const domain = await createDomain(req.body);
    res.status(201).json({ domain });
  } catch (err) {
    next(err);
  }
}

export async function adminUpdateDomain(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const domain = await updateDomain(param(req.params.domainId), req.body);
    res.json({ domain });
  } catch (err) {
    next(err);
  }
}

export async function adminDeleteDomain(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    await deleteDomain(param(req.params.domainId));
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}

export async function adminCreateSubdomain(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const subdomain = await createSubdomain(
      param(req.params.domainId),
      req.body
    );
    res.status(201).json({ subdomain });
  } catch (err) {
    next(err);
  }
}

export async function adminUpdateSubdomain(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const subdomain = await updateSubdomain(
      param(req.params.domainId),
      param(req.params.subdomainId),
      req.body
    );
    res.json({ subdomain });
  } catch (err) {
    next(err);
  }
}

export async function adminDeleteSubdomain(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    await deleteSubdomain(
      param(req.params.domainId),
      param(req.params.subdomainId)
    );
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}

export async function adminCreateCourse(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const course = await createCourse(
      param(req.params.domainId),
      param(req.params.subdomainId),
      req.body
    );
    res.status(201).json({ course });
  } catch (err) {
    next(err);
  }
}

export async function adminUpdateCourse(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const course = await updateCourse(
      param(req.params.domainId),
      param(req.params.subdomainId),
      param(req.params.courseId),
      req.body
    );
    res.json({ course });
  } catch (err) {
    next(err);
  }
}

export async function adminDeleteCourse(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    await deleteCourse(
      param(req.params.domainId),
      param(req.params.subdomainId),
      param(req.params.courseId)
    );
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}

export async function adminListInquiries(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const inquiries = await listInquiries();
    res.json({ inquiries, total: inquiries.length });
  } catch (err) {
    next(err);
  }
}

export async function adminUpdateInquiry(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const inquiry = await updateInquiryStatus(
      param(req.params.id),
      String(req.body?.status ?? '')
    );
    res.json({ inquiry });
  } catch (err) {
    next(err);
  }
}

export async function adminDeleteInquiry(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    await deleteInquiry(param(req.params.id));
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}

export async function adminListReviews(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    res.json(await listReviewsForAdmin());
  } catch (err) {
    next(err);
  }
}

export async function adminCreateReview(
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

export async function adminDeleteReview(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    await deleteReview(param(req.params.id));
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}
