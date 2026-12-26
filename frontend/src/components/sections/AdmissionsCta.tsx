import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { academyApi } from '../../services/api';
import type { AcademyInfo, CourseDomain } from '../../types/academy';
import {
  buildWhatsAppGeneralUrl,
  DISPLAY_LANDLINE,
  DISPLAY_MOBILE,
  RAW_LANDLINE,
  RAW_MOBILE,
} from '../../utils/whatsapp';
import { CourseSelector } from '../common/CourseSelector';

interface AdmissionsCtaProps {
  info: AcademyInfo;
  domains: CourseDomain[];
}

export function AdmissionsCta({ info, domains }: AdmissionsCtaProps) {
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
  } | null>(null);

  useEffect(() => {
    if (!domainSlug && domains.length > 0) {
      setDomainSlug(domains[0].slug);
      setCourseName(domains[0].subdomains[0]?.courses[0]?.name ?? '');
    }
  }, [domains, domainSlug]);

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
        message: `Enquiry ${response.inquiry.id} saved. Opening WhatsApp...`,
      });
      window.open(response.whatsappUrl, '_blank', 'noopener,noreferrer');
      setName('');
      setPhone('');
      setNote('');
    } catch (err) {
      const fallbackUrl = buildFallbackWhatsApp();
      const message =
        err instanceof Error && err.message.includes('Validation')
          ? err.message
          : 'Opening WhatsApp directly with your enquiry details.';

      if (err instanceof Error && err.message.includes('must')) {
        setFeedback({ type: 'error', message: err.message });
      } else {
        setFeedback({ type: 'fallback', message });
        window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-primary text-white py-16 sm:py-20 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left contact & campus visit column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-display font-bold uppercase tracking-[0.16em] text-white/85">
                {info.siteContent?.contactEyebrow || 'Enroll Now · Admissions Open'}
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight tracking-[-0.02em]">
                {info.siteContent?.contactHeadline ||
                  'Visit our Mayiladuthurai campus or send an enquiry.'}
              </h2>
              <p className="text-base text-white/90 leading-relaxed max-w-lg">
                {info.siteContent?.contactSubtext ||
                  'Get complete syllabus details, current fee discounts, summer offers, and flexible batch timings directly from our faculty desk.'}
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-white/25">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5 text-white" />
                <div>
                  <p className="font-display font-bold text-sm uppercase tracking-wider text-white/80">
                    Campus Address
                  </p>
                  <p className="mt-1 text-[15px] font-medium leading-relaxed">
                    <strong className="font-display font-bold tracking-wide">
                      {info.name}
                    </strong>
                    <br />
                    <strong className="font-display font-semibold">
                      Sun Software College
                    </strong>
                    <br />
                    {info.addressLine1},<br />
                    {info.addressLine2}
                  </p>
                  <a
                    href={info.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-2 text-xs font-display font-bold uppercase tracking-wider text-white underline underline-offset-4 hover:text-cream"
                  >
                    Open in Google Maps
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-2">
                <Phone className="w-5 h-5 shrink-0 mt-0.5 text-white" />
                <div className="space-y-1">
                  <p className="font-display font-bold text-sm uppercase tracking-wider text-white/80">
                    Admissions Phone
                  </p>
                  <div className="flex flex-wrap gap-x-6 gap-y-1 text-[16px] font-display font-bold">
                    <a
                      href={`tel:+91${RAW_MOBILE}`}
                      className="hover:underline underline-offset-4"
                    >
                      {info.mobileDisplay || DISPLAY_MOBILE}
                    </a>
                    <a
                      href={`tel:${RAW_LANDLINE}`}
                      className="hover:underline underline-offset-4"
                    >
                      {info.landlineDisplay || DISPLAY_LANDLINE}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-2">
                <Mail className="w-5 h-5 shrink-0 mt-0.5 text-white" />
                <div className="space-y-1 min-w-0">
                  <p className="font-display font-bold text-sm uppercase tracking-wider text-white/80">
                    Email
                  </p>
                  <div className="space-y-1 text-[14px] sm:text-[15px] font-medium">
                    {(info.emails && info.emails.length > 0
                      ? info.emails
                      : [
                          {
                            label: 'Sun Software College',
                            address: 'sunsoftwarecollege2001@gmail.com',
                          },
                          {
                            label: 'SAI Fire & Safety College',
                            address: 'saifiresafetycollege@gmail.com',
                          },
                        ]
                    ).map((item) => (
                      <a
                        key={item.address}
                        href={`mailto:${item.address.toLowerCase()}`}
                        className="block break-all hover:underline underline-offset-4"
                      >
                        {item.address.toLowerCase()}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right crisp white Enquiry Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="bg-white text-charcoal rounded-xl p-6 sm:p-8 shadow-sm border border-white/20 space-y-4"
            >
              <div>
                <h3 className="font-display font-bold text-xl text-charcoal">
                  Enquiry Form
                </h3>
                <p className="mt-1 text-sm text-charcoal-soft">
                  Submit your details and our admissions team will get back to you.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div>
                  <label
                    htmlFor="inq-name"
                    className="block text-xs font-display font-semibold uppercase tracking-wider text-charcoal-soft mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-md border border-line text-sm text-charcoal placeholder:text-muted focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inq-phone"
                    className="block text-xs font-display font-semibold uppercase tracking-wider text-charcoal-soft mb-1.5"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="inq-phone"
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
                idPrefix="cta"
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
                  htmlFor="inq-note"
                  className="block text-xs font-display font-semibold uppercase tracking-wider text-charcoal-soft mb-1.5"
                >
                  Preferred Timing or Question (Optional)
                </label>
                <textarea
                  id="inq-note"
                  rows={2}
                  maxLength={500}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="E.g., Morning batch, fee discount, duration..."
                  className="w-full px-3.5 py-2.5 rounded-md border border-line text-sm text-charcoal placeholder:text-muted focus:border-primary focus:outline-none resize-none"
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`flex items-start gap-2 rounded-md px-3.5 py-2.5 text-xs font-medium ${
                    feedback.type === 'error'
                      ? 'bg-red-50 text-red-700 border border-red-200'
                      : 'bg-cream text-charcoal border border-line-warm'
                  }`}
                >
                  {feedback.type !== 'error' && (
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  )}
                  <span>{feedback.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-charcoal hover:bg-black disabled:opacity-60 text-white font-display font-semibold text-[15px] transition-colors cursor-pointer"
              >
                {submitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
