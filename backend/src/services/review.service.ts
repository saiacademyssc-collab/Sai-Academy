import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { env } from '../config/env.js';
import { SEED_REVIEWS } from '../data/academy.seed.js';
import type {
  CreateReviewDto,
  PublicReview,
  ReviewsResponse,
  StoredReview,
} from '../types/academy.js';
import { ValidationError } from './inquiry.service.js';
import { NotFoundError } from './store.service.js';

const REVIEWS_FILE = path.join(env.dataDir, 'reviews.json');

function formatDisplayDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function toPublicReview(review: StoredReview): PublicReview {
  return {
    id: review.id,
    name: review.name,
    rating: review.rating,
    comment: review.comment,
    postedOn: review.postedOn,
  };
}

export function validateReviewPayload(payload: unknown): CreateReviewDto {
  const errors: string[] = [];

  if (!payload || typeof payload !== 'object') {
    throw new ValidationError(['Request body must be a JSON object.']);
  }

  const raw = payload as Record<string, unknown>;
  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  const phone = typeof raw.phone === 'string' ? raw.phone.trim() : '';
  const comment = typeof raw.comment === 'string' ? raw.comment.trim() : '';
  const ratingNum = Number(raw.rating);

  if (name.length < 2 || name.length > 80) {
    errors.push('Name must be between 2 and 80 characters.');
  }

  const digitsOnly = phone.replace(/\D/g, '');
  if (digitsOnly.length < 8 || digitsOnly.length > 15) {
    errors.push('Phone number must contain between 8 and 15 digits (kept private).');
  }

  if (!Number.isInteger(ratingNum) || ratingNum < 1 || ratingNum > 5) {
    errors.push('Rating must be a whole number between 1 and 5.');
  }

  if (comment.length < 3 || comment.length > 600) {
    errors.push('Comment must be between 3 and 600 characters.');
  }

  if (errors.length > 0) {
    throw new ValidationError(errors);
  }

  return { name, phone, rating: ratingNum, comment };
}

async function readReviewsFile(): Promise<StoredReview[]> {
  try {
    const content = await readFile(REVIEWS_FILE, 'utf-8');
    const parsed = JSON.parse(content);
    return Array.isArray(parsed) ? (parsed as StoredReview[]) : [];
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') {
      const seeded = structuredClone(SEED_REVIEWS);
      await writeReviewsFile(seeded);
      return seeded;
    }
    throw err;
  }
}

async function writeReviewsFile(reviews: StoredReview[]): Promise<void> {
  await mkdir(env.dataDir, { recursive: true });
  await writeFile(REVIEWS_FILE, JSON.stringify(reviews, null, 2), 'utf-8');
}

export async function listReviews(): Promise<ReviewsResponse> {
  const stored = (await readReviewsFile()).sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );

  const totalVotes = stored.length;
  const averageRating =
    totalVotes === 0
      ? 0
      : Number(
          (stored.reduce((sum, r) => sum + r.rating, 0) / totalVotes).toFixed(1)
        );

  return {
    reviews: stored.map(toPublicReview),
    averageRating,
    totalVotes,
  };
}

export async function listReviewsForAdmin(): Promise<{
  reviews: StoredReview[];
  averageRating: number;
  totalVotes: number;
}> {
  const stored = (await readReviewsFile()).sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
  const totalVotes = stored.length;
  const averageRating =
    totalVotes === 0
      ? 0
      : Number(
          (stored.reduce((sum, r) => sum + r.rating, 0) / totalVotes).toFixed(1)
        );
  return { reviews: stored, averageRating, totalVotes };
}

export async function createReview(payload: unknown): Promise<{
  review: PublicReview;
  averageRating: number;
  totalVotes: number;
}> {
  const validated = validateReviewPayload(payload);
  const now = new Date();

  const stored: StoredReview = {
    id: `REV-${randomUUID().slice(0, 8).toUpperCase()}`,
    name: validated.name,
    phone: validated.phone,
    rating: validated.rating,
    comment: validated.comment,
    postedOn: formatDisplayDate(now),
    createdAt: now.toISOString(),
  };

  const existing = await readReviewsFile();
  existing.push(stored);
  await writeReviewsFile(existing);

  const summary = await listReviews();
  return {
    review: toPublicReview(stored),
    averageRating: summary.averageRating,
    totalVotes: summary.totalVotes,
  };
}

export async function deleteReview(id: string): Promise<void> {
  const existing = await readReviewsFile();
  const idx = existing.findIndex((r) => r.id === id);
  if (idx === -1) throw new NotFoundError(`Review "${id}" not found.`);
  existing.splice(idx, 1);
  await writeReviewsFile(existing);
}
