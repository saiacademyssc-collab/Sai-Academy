import mongoose, { Schema, type Model } from 'mongoose';

export interface AdminSessionDocument {
  tokenHash: string;
  username: string;
  expiresAt: Date;
}

const sessionSchema = new Schema<AdminSessionDocument>(
  {
    tokenHash: { type: String, required: true, unique: true, index: true },
    username: { type: String, required: true },
    expiresAt: { type: Date, required: true, expires: 0 },
  },
  {
    collection: 'admin_sessions',
    versionKey: false,
  }
);

export const AdminSessionModel: Model<AdminSessionDocument> =
  (mongoose.models.AdminSession as Model<AdminSessionDocument>) ||
  mongoose.model<AdminSessionDocument>('AdminSession', sessionSchema);
