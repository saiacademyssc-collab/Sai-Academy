import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Phone, X } from 'lucide-react';
import { academyApi } from '../../services/api';
import type { AcademyInfo, CourseDomain } from '../../types/academy';
import {
  buildWhatsAppGeneralUrl,
  DISPLAY_MOBILE,
  RAW_MOBILE,
} from '../../utils/whatsapp';
import { CourseSelector } from './CourseSelector';
import { WhatsAppIcon } from './WhatsAppIcon';
import saiLogoMark from '../../assets/sai-logo-mark.png';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  info: AcademyInfo;
  domains: CourseDomain[];
}

export function EnquiryModal({
  isOpen,
  onClose,
  info,
  domains,
}: EnquiryModalProps) {
  const defaultDomain = domains[0];
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [domainSlug, setDomainSlug] = useState(defaultDomain?.slug ?? '');
  const [courseName, setCourseName] = useState(
    defaultDomain?.subdomains[0]?.courses[0]?.name ?? ''
  );
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'fallback' | 'error';
    message: string;
    whatsappUrl?: string;
  } | null>(null);

  useEffect(() => {
    if (!domainSlug && domains.length > 0) {
      setDomainSlug(domains[0].slug);
      setCourseName(domains[0].subdomains[0]?.courses[0]?.name ?? '');
    }
  }, [domains, domainSlug]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeDomain = domains.find((d) => d.slug === domainSlug);
  const formattedCourse = activeDomain
    ? `${courseName} (${activeDomain.shortName})`
    : courseName;

  const buildFallbackWhatsApp = () => {
    const lines = [
      'Hello SAI Academy,',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Interested in: ${formattedCourse}`,
    ];
    if (note.trim()) {
      lines.push(`Message: ${note.trim()}`);
    }
    return buildWhatsAppGeneralUrl(lines.join('\n'));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const response = await academyApi.submitInquiry({
        name: name.trim(),
        phone: phone.trim(),
        course: formattedCourse,
        note: note.trim() || undefined,
      });

      setFeedback({
        type: 'success',
        message: `Thank you! Your enquiry (${response.inquiry.id}) has been saved. Our admissions team will reach out shortly.`,
        whatsappUrl: response.whatsappUrl,
      });
      setName('');
      setPhone('');
      setNote('');
    } catch (err) {
      if (err instanceof Error && err.message.includes('must')) {
        setFeedback({ type: 'error', message: err.message });
      } else {
        setFeedback({
          type: 'fallback',
          message:
            'Your enquiry is ready. Click below to send it directly to our admissions desk on WhatsApp.',
          whatsappUrl: buildFallbackWhatsApp(),
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-charcoal/65 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-xl shadow-2xl my-auto flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Clean orange header */}
        <div className="bg-primary text-white px-6 py-4 rounded-t-xl flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 shrink-0 rounded-lg bg-white p-1 shadow-sm flex items-center justify-center overflow-hidden">
              <img
                src={saiLogoMark}
                alt="SAI Academy logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <p className="text-[11px] font-display font-bold uppercase tracking-[0.12em] text-white/90">
                {info.name} &middot; Sun Software College &middot; Since {info.foundedYear}
              </p>
              <h2
                id="enquiry-modal-title"
                className="mt-0.5 font-display font-extrabold text-xl sm:text-2xl leading-tight"
              >
                {info.siteContent?.enquiryModalTitle || 'Admission Enquiry Form'}
              </h2>
              <p className="mt-0.5 text-xs text-white/90">
                {info.siteContent?.enquiryModalOffer ||
                  '35% Off Safety Diplomas • 50% Off Spoken English'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 shrink-0 rounded-md bg-white/15 hover:bg-white/25 inline-flex items-center justify-center text-white transition-colors cursor-pointer"
            aria-label="Close enquiry form"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form body */}
        <div className="p-5 sm:p-6 space-y-4">
          {feedback && (feedback.type === 'success' || feedback.type === 'fallback') ? (
            <div className="py-4 text-center space-y-4">
              <div className="w-12 h-12 mx-auto rounded-full bg-cream border border-line-warm flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display font-bold text-lg text-charcoal">
                  {feedback.type === 'success' ? 'Enquiry Submitted' : 'Ready to Send'}
                </h3>
                <p className="text-sm text-charcoal-soft leading-relaxed">
                  {feedback.message}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-1">
                {feedback.whatsappUrl && (
                  <a
                    href={feedback.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-primary hover:bg-primary-dark text-white font-display font-semibold text-sm transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    Continue on WhatsApp
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setFeedback(null);
                    onClose();
                  }}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-md border border-line text-charcoal font-display font-semibold text-sm hover:bg-cream transition-colors cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="modal-name"
                    className="block text-xs font-display font-semibold uppercase tracking-wider text-charcoal-soft mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2.5 rounded-md border border-line text-sm text-charcoal placeholder:text-muted focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-phone"
                    className="block text-xs font-display font-semibold uppercase tracking-wider text-charcoal-soft mb-1.5"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    required
                    pattern="[0-9+\s\-]{8,15}"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit number"
                    className="w-full px-3.5 py-2.5 rounded-md border border-line text-sm text-charcoal placeholder:text-muted focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <CourseSelector
                idPrefix="modal"
                domains={domains}
                selectedDomainSlug={domainSlug}
                selectedCourseName={courseName}
                onChange={(nextSlug, nextCourse) => {
                  setDomainSlug(nextSlug);
                  setCourseName(nextCourse);
                }}
              />

              <div>
                <label
                  htmlFor="modal-note"
                  className="block text-xs font-display font-semibold uppercase tracking-wider text-charcoal-soft mb-1.5"
                >
                  Preferred Timing / Message (Optional)
                </label>
                <textarea
                  id="modal-note"
                  rows={2}
                  maxLength={500}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="E.g., Morning batch, fee structure, duration..."
                  className="w-full px-3.5 py-2 rounded-md border border-line text-sm text-charcoal placeholder:text-muted focus:border-primary focus:outline-none resize-none"
                />
              </div>

              {feedback?.type === 'error' && (
                <p
                  role="alert"
                  className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2"
                >
                  {feedback.message}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-charcoal hover:bg-black disabled:opacity-60 text-white font-display font-semibold text-[15px] transition-colors cursor-pointer"
              >
                {submitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
              </button>

              <div className="pt-2 border-t border-line flex items-center justify-between text-xs text-muted">
                <span>Need immediate help?</span>
                <a
                  href={`tel:+91${RAW_MOBILE}`}
                  className="inline-flex items-center gap-1.5 font-display font-bold text-primary-dark hover:text-primary"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call {DISPLAY_MOBILE}
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
