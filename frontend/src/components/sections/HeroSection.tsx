import { ArrowRight, ClipboardList, MapPin } from 'lucide-react';
import heroCampus from '../../assets/hero-campus.jpg';
import type { AcademyInfo } from '../../types/academy';

interface HeroSectionProps {
  info: AcademyInfo;
  onExploreCourses: (domainSlug?: string) => void;
  onOpenEnquiry: () => void;
}

export function HeroSection({
  info,
  onExploreCourses,
  onOpenEnquiry,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative bg-white overflow-x-clip border-b border-line"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center py-12 sm:py-16 lg:py-20">
          {/* Left editorial column */}
          <div className="lg:col-span-7 space-y-7">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted animate-fade-up">
              <span className="inline-flex items-center gap-2 text-primary-dark bg-cream border border-line-warm px-3 py-1 rounded-full">
                Since {info.foundedYear} &middot; {info.certification}
              </span>
              <span className="inline-flex items-center gap-1.5 text-charcoal-soft">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                Mayiladuthurai
              </span>
            </div>

            <div className="space-y-4 animate-fade-up" style={{ animationDelay: '90ms' }}>
              <h1 className="font-display font-extrabold text-charcoal text-[2.25rem] leading-[1.12] sm:text-5xl lg:text-[3.5rem] tracking-[-0.025em]">
                {info.siteContent?.heroTitle || 'Empowering minds for'}{' '}
                <span className="text-primary">
                  {info.siteContent?.heroHighlight || 'lasting careers.'}
                </span>
              </h1>
              <p className="text-base sm:text-lg text-charcoal-soft leading-relaxed max-w-2xl">
                {info.siteContent?.heroSubtitle ||
                  `${info.name} — unit of Sun Software College (Est. ${info.foundedYear}). Job-oriented Fire & Safety Management, Engineering CAD, Computer Education, Tally Prime/ERP 9, Animation, Mobile & CCTV Service, Aviation & Logistics, and Spoken English.`}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-1 animate-fade-up" style={{ animationDelay: '170ms' }}>
              <button
                type="button"
                onClick={() => onExploreCourses('all')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-primary hover:bg-primary-dark text-white font-display font-semibold text-[15px] transition-colors cursor-pointer"
              >
                Explore Courses by Domain
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md border border-charcoal text-charcoal hover:bg-charcoal hover:text-white font-display font-semibold text-[15px] transition-colors cursor-pointer"
              >
                <ClipboardList className="w-4 h-4" />
                Enquiry
              </button>
            </div>

            {/* Brand pillars - restrained typographic rule */}
            <div className="pt-6 border-t border-line">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-display font-semibold tracking-wide text-charcoal">
                {info.pillars.map((pillar, idx) => (
                  <span key={pillar} className="inline-flex items-center gap-5">
                    <span>{pillar}</span>
                    {idx < info.pillars.length - 1 && (
                      <span className="w-1 h-1 rounded-full bg-primary" aria-hidden="true" />
                    )}
                  </span>
                ))}
              </div>
              <p className="mt-2.5 text-sm text-muted">
                {info.addressLine1}, {info.addressLine2}
              </p>
            </div>
          </div>

          {/* Right orange-framed editorial photo */}
          <div className="lg:col-span-5 animate-fade-in" style={{ animationDelay: '150ms' }}>
            <div className="bg-primary rounded-xl p-3 sm:p-4">
              <div className="overflow-hidden rounded-lg bg-cream aspect-[4/4.6] sm:aspect-[4/4.3] lg:aspect-[3/3.6]">
                <img
                  src={heroCampus}
                  alt="Students collaborating with faculty mentor at SAI Academy classroom"
                  className="w-full h-full object-cover object-top animate-image-reveal"
                  loading="eager"
                />
              </div>
              <div className="mt-3.5 px-1.5 flex items-center justify-between gap-4 text-white">
                <div>
                  <p className="font-display font-bold text-[15px] leading-snug">
                    {info.siteContent?.heroOfferTitle ||
                      '35% Off Safety • 50% Off Spoken English'}
                  </p>
                  <p className="text-xs text-white/90">
                    {info.siteContent?.heroOfferSubtitle ||
                      'Plus free study materials on select courses'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onExploreCourses('fire-safety')}
                  className="shrink-0 inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider bg-white text-primary-dark hover:bg-cream px-3.5 py-2 rounded-md transition-colors cursor-pointer"
                >
                  View
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
