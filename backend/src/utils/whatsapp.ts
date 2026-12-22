import { env } from '../config/env.js';

export function buildInquiryWhatsAppUrl(params: {
  name: string;
  phone: string;
  course: string;
  note?: string;
}): string {
  const lines = [
    'Hello SAI Academy,',
    `Name: ${params.name}`,
    `Phone: ${params.phone}`,
    `Interested in: ${params.course}`,
  ];
  if (params.note && params.note.trim().length > 0) {
    lines.push(`Message: ${params.note.trim()}`);
  }
  return `https://wa.me/${env.whatsappNumber}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}
