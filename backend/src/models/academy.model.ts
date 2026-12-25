import mongoose, { Schema, type Model } from 'mongoose';
import type {
  AcademyInfo,
  CourseDomain,
  Division,
} from '../types/academy.js';

export interface AcademyStoreDocument {
  key: string;
  info: AcademyInfo;
  divisions: Division[];
  domains: CourseDomain[];
  catalogVersion?: number;
  updatedAt: Date;
}

const academyStoreSchema = new Schema<AcademyStoreDocument>(
  {
    key: { type: String, required: true, unique: true, default: 'primary' },
    info: { type: Schema.Types.Mixed, required: true },
    divisions: { type: Schema.Types.Mixed, required: true, default: [] },
    domains: { type: Schema.Types.Mixed, required: true, default: [] },
    catalogVersion: { type: Number, default: 1 },
    updatedAt: { type: Date, required: true, default: Date.now },
  },
  {
    collection: 'academy_store',
    versionKey: false,
    minimize: false,
  }
);

export const AcademyStoreModel: Model<AcademyStoreDocument> =
  (mongoose.models.AcademyStore as Model<AcademyStoreDocument>) ||
  mongoose.model<AcademyStoreDocument>('AcademyStore', academyStoreSchema);
