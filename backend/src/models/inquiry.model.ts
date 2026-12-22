import mongoose, { Schema, type Model } from 'mongoose';
import type { InquiryRecord } from '../types/academy.js';

const inquirySchema = new Schema<InquiryRecord>(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    phone: { type: String, required: true, trim: true, maxlength: 20 },
    course: { type: String, required: true, trim: true, maxlength: 160 },
    note: { type: String, trim: true, maxlength: 500 },
    status: {
      type: String,
      enum: ['new', 'contacted', 'enrolled'],
      default: 'new',
      index: true,
    },
    source: { type: String, enum: ['website'], default: 'website' },
    createdAt: { type: String, required: true, index: true },
  },
  {
    collection: 'inquiries',
    versionKey: false,
  }
);

export const InquiryModel: Model<InquiryRecord> =
  (mongoose.models.Inquiry as Model<InquiryRecord>) ||
  mongoose.model<InquiryRecord>('Inquiry', inquirySchema);
