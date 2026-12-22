import { randomUUID } from 'node:crypto';
import { SEED_REVIEWS } from '../data/academy.seed.js';
import { ReviewModel } from '../models/review.model.js';
import type {
  CreateReviewDto,
  PublicReview,
  ReviewsResponse,
  StoredReview,
} from '../types/academy.js';
import { ValidationError } from './inquiry.service.js';
import { NotFoundError } from './store.service.js';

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
    errors.push(
      'Phone number must contain between 8 and 15 digits (kept private).'
    );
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

export async function seedReviewsIfEmpty(): Promise<void> {
  const count = await ReviewModel.estimatedDocumentCount();
  if (count > 0) return;

  await ReviewModel.insertMany(structuredClone(SEED_REVIEWS));
  console.log('[mongodb] seeded initial student reviews');
}

function summarizeRating(reviews: StoredReview[]): {
  averageRating: number;
  totalVotes: number;
} {
  const totalVotes = reviews.length;
  const averageRating =
    totalVotes === 0
      ? 0
      : Number(
          (reviews.reduce((sum, r) => sum + r.rating, 0) / totalVotes).toFixed(
            1
          )
        );
  return { averageRating, totalVotes };
}

export async function listReviews(): Promise<ReviewsResponse> {
  const stored = await ReviewModel.find().sort({ createdAt: -1 }).lean();
  const { averageRating, totalVotes } = summarizeRating(stored);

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
  const stored = await ReviewModel.find().sort({ createdAt: -1 }).lean();
  const { averageRating, totalVotes } = summarizeRating(stored);

  return {
    reviews: stored.map((r) => ({
      id: r.id,
      name: r.name,
      ...(r.phone ? { phone: r.phone } : {}),
      rating: r.rating,
      comment: r.comment,
      postedOn: r.postedOn,
      createdAt: r.createdAt,
    })),
    averageRating,
    totalVotes,
  };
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

  await ReviewModel.create(stored);
  const summary = await listReviews();

  return {
    review: toPublicReview(stored),
    averageRating: summary.averageRating,
    totalVotes: summary.totalVotes,
  };
}

export async function deleteReview(id: string): Promise<void> {
  const result = await ReviewModel.deleteOne({ id });
  if (result.deletedCount === 0) {
    throw new NotFoundError(`Review "${id}" not found.`);
  }
}
