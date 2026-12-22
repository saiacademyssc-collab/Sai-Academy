import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { env } from '../config/env.js';
import type {
  CreateInquiryDto,
  InquiryRecord,
  InquiryStatus,
} from '../types/academy.js';
import { buildInquiryWhatsAppUrl } from '../utils/whatsapp.js';
import { NotFoundError } from './store.service.js';

const INQUIRIES_FILE = path.join(env.dataDir, 'inquiries.json');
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

async function readInquiriesFile(): Promise<InquiryRecord[]> {
  try {
    const content = await readFile(INQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(content);
    if (!Array.isArray(parsed)) return [];
    return (parsed as InquiryRecord[]).map((item) => ({
      ...item,
      status: VALID_STATUSES.includes(item.status) ? item.status : 'new',
    }));
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') {
      return [];
    }
    throw err;
  }
}

async function writeInquiriesFile(records: InquiryRecord[]): Promise<void> {
  await mkdir(env.dataDir, { recursive: true });
  await writeFile(INQUIRIES_FILE, JSON.stringify(records, null, 2), 'utf-8');
}

export async function listInquiries(): Promise<InquiryRecord[]> {
  const records = await readInquiriesFile();
  return records.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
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

  const existing = await readInquiriesFile();
  existing.push(inquiry);
  await writeInquiriesFile(existing);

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
  const records = await readInquiriesFile();
  const target = records.find((r) => r.id === id);
  if (!target) throw new NotFoundError(`Inquiry "${id}" not found.`);
  target.status = status as InquiryStatus;
  await writeInquiriesFile(records);
  return target;
}

export async function deleteInquiry(id: string): Promise<void> {
  const records = await readInquiriesFile();
  const idx = records.findIndex((r) => r.id === id);
  if (idx === -1) throw new NotFoundError(`Inquiry "${id}" not found.`);
  records.splice(idx, 1);
  await writeInquiriesFile(records);
}
