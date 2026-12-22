export const WHATSAPP_NUMBER = '919443187730';
export const DISPLAY_MOBILE = '+91 94431 87730';
export const RAW_MOBILE = '9443187730';
export const DISPLAY_LANDLINE = '04364 453 978';
export const RAW_LANDLINE = '04364453978';

export function buildWhatsAppCourseUrl(courseName: string, category?: string): string {
  const categoryPart = category ? ` (${category})` : '';
  const message = `Hello SAI Academy, I would like to enquire about "${courseName}"${categoryPart}. Please share fees, batch timings, and admission details.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppServiceUrl(serviceName: string): string {
  const message = `Hello SAI Academy / Sun Software College, I would like to enquire about your "${serviceName}" Graphics Design service. Please share pricing and turnaround details.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppGeneralUrl(customMessage?: string): string {
  const message =
    customMessage ||
    'Hello SAI Academy, I would like to know more about admissions, current offers, and courses in Mayiladuthurai.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
