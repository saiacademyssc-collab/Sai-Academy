import { randomUUID } from 'node:crypto';
import { InquiryModel } from '../models/inquiry.model.js';
import type {
  CreateInquiryDto,
  InquiryRecord,
  InquiryStatus,
} from '../types/academy.js';
import { buildInquiryWhatsAppUrl } from '../utils/whatsapp.js';
import { NotFoundError } from './store.service.js';

const VALID_STATUSES: InquiryStatus[] = ['new', 'contacted', 'enrolled'];

export class ValidationError extends Error {
  details: string[];

  constructor(details: string[]) {
    super('Validation failed');
    this.name = 'ValidationError';
    this.details = details;
  }
}

export function validateInquiryPayload(payload: unknown): CreateInquiryDto {
  const errors: string[] = [];

  if (!payload || typeof payload !== 'object') {
    throw new ValidationError(['Request body must be a JSON object.']);
  }

  const raw = payload as Record<string, unknown>;
  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  const phone = typeof raw.phone === 'string' ? raw.phone.trim() : '';
  const course = typeof raw.course === 'string' ? raw.course.trim() : '';
  const note = typeof raw.note === 'string' ? raw.note.trim() : undefined;

  if (name.length < 2 || name.length > 100) {
    errors.push('Name must be between 2 and 100 characters.');
  }

  const digitsOnly = phone.replace(/\D/g, '');
  if (digitsOnly.length < 8 || digitsOnly.length > 15) {
    errors.push('Phone number must contain between 8 and 15 digits.');
  }

  if (course.length < 2 || course.length > 160) {
    errors.push('Please select a valid course or design service.');
  }

  if (note && note.length > 500) {
    errors.push('Message must be 500 characters or fewer.');
  }

  if (errors.length > 0) {
    throw new ValidationError(errors);
  }

  return {
    name,
    phone,
    course,
    note: note && note.length > 0 ? note : undefined,
  };
}

function toInquiryRecord(doc: InquiryRecord): InquiryRecord {
  return {
    id: doc.id,
    name: doc.name,
    phone: doc.phone,
    course: doc.course,
    ...(doc.note ? { note: doc.note } : {}),
    status: VALID_STATUSES.includes(doc.status) ? doc.status : 'new',
    createdAt: doc.createdAt,
    source: doc.source || 'website',
  };
}

export async function listInquiries(): Promise<InquiryRecord[]> {
  const docs = await InquiryModel.find().sort({ createdAt: -1 }).lean();
  return docs.map(toInquiryRecord);
}

export async function createInquiry(
  payload: unknown
): Promise<{ inquiry: InquiryRecord; whatsappUrl: string }> {
  const validated = validateInquiryPayload(payload);

  const inquiry: InquiryRecord = {
    id: `INQ-${randomUUID().slice(0, 8).toUpperCase()}`,
    name: validated.name,
    phone: validated.phone,
    course: validated.course,
    ...(validated.note ? { note: validated.note } : {}),
    status: 'new',
    createdAt: new Date().toISOString(),
    source: 'website',
  };

  await InquiryModel.create(inquiry);

  const whatsappUrl = buildInquiryWhatsAppUrl({
    name: inquiry.name,
    phone: inquiry.phone,
    course: inquiry.course,
    note: inquiry.note,
  });

  return { inquiry, whatsappUrl };
}

export async function updateInquiryStatus(
  id: string,
  status: string
): Promise<InquiryRecord> {
  if (!VALID_STATUSES.includes(status as InquiryStatus)) {
    throw new ValidationError([
      `Status must be one of: ${VALID_STATUSES.join(', ')}.`,
    ]);
  }
  const updated = await InquiryModel.findOneAndUpdate(
    { id },
    { $set: { status: status as InquiryStatus } },
    { new: true }
  ).lean();

  if (!updated) throw new NotFoundError(`Inquiry "${id}" not found.`);
  return toInquiryRecord(updated);
}

export async function deleteInquiry(id: string): Promise<void> {
  const result = await InquiryModel.deleteOne({ id });
  if (result.deletedCount === 0) {
    throw new NotFoundError(`Inquiry "${id}" not found.`);
  }
}
