import { ArrowRight, ChevronRight } from 'lucide-react';
import type { CourseDomain } from '../../types/academy';
import { DOMAIN_IMAGES } from '../../utils/media';
import { Reveal } from '../common/Reveal';

interface DomainsOverviewSectionProps {
  domains: CourseDomain[];
  onOpenCourses: (domainSlug?: string) => void;
}

export function DomainsOverviewSection({
  domains,
  onOpenCourses,
}: DomainsOverviewSectionProps) {
  const totalCourses = domains.reduce(
    (sum, d) =>
      sum + d.subdomains.reduce((inner, sd) => inner + sd.courses.length, 0),
    0
  );

  return (
    <section
      id="domains"
      className="bg-cream py-16 sm:py-20 lg:py-24 border-b border-line-warm scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clear section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-xs font-display font-bold uppercase tracking-[0.14em] text-primary-dark">
              Course Categories &middot; Domain &amp; Sub-Domain
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-charcoal tracking-[-0.02em] leading-tight">
              Choose a Career Domain
            </h2>
            <p className="text-base text-charcoal-soft leading-relaxed">
              Every category groups related courses into clear sub-domains. Click any
              domain to open its full syllabus page and enquire on WhatsApp.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenCourses('all')}
            className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-primary hover:bg-primary-dark text-white font-display font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
          >
            Browse All {totalCourses} Courses
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Clean, airy 3-column domain directory */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {domains.map((domain, idx) => {
            const count = domain.subdomains.reduce(
              (sum, sd) => sum + sd.courses.length,
              0
            );
            return (
              <Reveal key={domain.id} delay={(idx % 3) * 70} className="flex">
              <article
                onClick={() => onOpenCourses(domain.slug)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenCourses(domain.slug);
                  }
                }}
                role="button"
                tabIndex={0}
                className="group w-full bg-white rounded-xl border border-line-warm hover:border-primary transition-colors overflow-hidden flex flex-col cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {/* Clean photo header with subtle domain number */}
                <div className="relative aspect-[16/9] overflow-hidden bg-charcoal">
                  <img
                    src={DOMAIN_IMAGES[domain.imageKey]}
                    alt={domain.name}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded bg-charcoal/90 text-white font-display font-bold text-[11px] tracking-wider">
                      {domain.number}
                    </span>
                    <span className="px-2.5 py-1 rounded bg-white/95 text-charcoal font-display font-semibold text-[11px]">
                      {count} {count === 1 ? 'Course' : 'Courses'}
                    </span>
                  </div>
                  {domain.bannerOffer && (
                    <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-primary text-white font-display font-bold text-[11px]">
                      {domain.slug === 'fire-safety'
                        ? '35% Off Diplomas'
                        : domain.slug === 'languages-aptitude'
                          ? '50% Off Spoken English'
                          : 'Summer Offers'}
                    </span>
                  )}
                </div>

                {/* Clear readable content */}
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-display font-bold text-xl text-charcoal group-hover:text-primary-dark leading-snug transition-colors">
                        {domain.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-muted">
                        {domain.wing}
                      </p>
                    </div>

                    {/* Crystal-clear sub-domain list */}
                    <div className="pt-3 border-t border-line space-y-2">
                      <p className="text-[11px] font-display font-bold uppercase tracking-[0.12em] text-muted">
                        Sub-domains included
                      </p>
                      <ul className="space-y-1.5">
                        {domain.subdomains.map((sd) => (
                          <li
                            key={sd.id}
                            className="flex items-center justify-between gap-2 text-sm text-charcoal"
                          >
                            <span className="inline-flex items-center gap-2 min-w-0">
                              <ChevronRight className="w-3.5 h-3.5 text-primary shrink-0" />
                              <span className="truncate font-medium">
                                {sd.name}
                              </span>
                            </span>
                            <span className="text-xs text-muted shrink-0 tabular-nums">
                              {sd.courses.length}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Consistent bottom CTA */}
                  <div className="pt-4 border-t border-line flex items-center justify-between text-sm font-display font-bold text-primary-dark group-hover:text-primary">
                    <span>View {domain.shortName} Courses</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
