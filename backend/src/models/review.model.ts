import mongoose, { Schema, type Model } from 'mongoose';
import type { StoredReview } from '../types/academy.js';

const reviewSchema = new Schema<StoredReview>(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 80 },
    phone: { type: String, trim: true, maxlength: 20 },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true, maxlength: 600 },
    postedOn: { type: String, required: true },
    createdAt: { type: String, required: true, index: true },
  },
  {
    collection: 'reviews',
    versionKey: false,
  }
);

export const ReviewModel: Model<StoredReview> =
  (mongoose.models.Review as Model<StoredReview>) ||
  mongoose.model<StoredReview>('Review', reviewSchema);
