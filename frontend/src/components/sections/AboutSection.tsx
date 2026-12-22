import { Check, Award, Calendar, Eye, UserCheck } from 'lucide-react';
import type { AcademyInfo } from '../../types/academy';
import { Reveal } from '../common/Reveal';

interface AboutSectionProps {
  info: AcademyInfo;
  averageRating: number;
  totalVotes: number;
  totalDomains: number;
  totalCourses: number;
}

export function AboutSection({
  info,
  averageRating,
  totalVotes,
  totalDomains,
  totalCourses,
}: AboutSectionProps) {
  const stats = [
    {
      icon: Calendar,
      label: 'Established',
      value: String(info.foundedYear),
      sub: 'Unit of Sun Software College',
    },
    {
      icon: Award,
      label: 'Student Rating',
      value: `${averageRating.toFixed(1)} / 5`,
      sub: `${totalVotes} verified reviews`,
    },
    {
      icon: UserCheck,
      label: 'Course Catalog',
      value: `${totalCourses}+`,
      sub: `Across ${totalDomains} domains`,
    },
    {
      icon: Eye,
      label: 'Profile Views',
      value: info.about.viewsCount.toLocaleString('en-IN'),
      sub: 'Mayiladuthurai campus',
    },
  ];

  return (
    <section
      id="about"
      className="bg-white py-16 sm:py-20 lg:py-24 border-b border-line scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left narrative column */}
          <Reveal className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-display font-bold uppercase tracking-[0.14em] text-primary">
                About Us &middot; {info.about.unitOf}
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-charcoal tracking-[-0.02em] leading-tight">
                {info.about.headline}
              </h2>
              <p className="text-base text-charcoal-soft leading-relaxed">
                {info.about.englishSummary}
              </p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5 pt-2">
              {info.about.englishHighlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-charcoal-soft leading-relaxed"
                >
                  <Check className="w-4 h-4 text-primary shrink-0 mt-1" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* Bilingual Tamil summary plate */}
            <div className="mt-4 p-5 sm:p-6 rounded-xl bg-cream border border-line-warm space-y-2">
              <p className="text-xs font-display font-bold uppercase tracking-[0.14em] text-primary-dark">
                எங்களை பற்றி &middot; {info.tamilSubtitle}
              </p>
              <p className="text-sm sm:text-[15px] text-charcoal leading-[1.75]">
                {info.about.tamilSummary}
              </p>
            </div>
          </Reveal>

          {/* Right structured heritage & stats column */}
          <Reveal delay={120} className="lg:col-span-5 space-y-6">
            <div className="border-t-2 border-charcoal bg-white divide-y divide-line">
              {stats.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="py-5 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-md bg-cream border border-line-warm flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs font-display font-semibold uppercase tracking-[0.1em] text-muted">
                          {item.label}
                        </p>
                        <p className="text-xs text-charcoal-soft mt-0.5">
                          {item.sub}
                        </p>
                      </div>
                    </div>
                    <p className="font-display font-extrabold text-2xl sm:text-[26px] text-charcoal tabular-nums">
                      {item.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
