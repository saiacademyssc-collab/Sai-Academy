import type { AcademyInfo, Division } from '../../types/academy';
import { Reveal } from '../common/Reveal';

interface DivisionsBandProps {
  info: AcademyInfo;
  divisions: Division[];
}

export function DivisionsBand({ info, divisions }: DivisionsBandProps) {
  return (
    <section
      aria-label="Our institutional divisions"
      className="bg-cream border-b border-line-warm/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-8 border-b border-line-warm">
          <div>
            <p className="text-xs font-display font-bold uppercase tracking-[0.14em] text-primary-dark">
              One Campus &bull; Four Specialized Wings
            </p>
            <h2 className="mt-1.5 font-display font-bold text-xl sm:text-2xl text-charcoal">
              Training institutions serving Mayiladuthurai
            </h2>
          </div>
          <p className="text-sm font-medium text-charcoal-soft">
            {info.tamilSubtitle} &middot; {info.certification}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 divide-line-warm sm:gap-x-8 gap-y-6 sm:gap-y-8 pt-8">
          {divisions.map((division, idx) => (
            <Reveal
              key={division.number}
              delay={idx * 70}
              className={
                idx === 0
                  ? 'pt-0'
                  : 'pt-6 sm:pt-0 lg:border-l lg:border-line-warm lg:pl-7'
              }
            >
              <span className="font-display font-bold text-xs tracking-[0.14em] text-primary-dark">
                {division.number}
              </span>
              <h3 className="mt-2 font-display font-bold text-[17px] text-charcoal leading-snug">
                {division.name}
              </h3>
              <p className="mt-1 text-xs font-semibold text-primary-dark">
                {division.subtitle}
              </p>
              <p className="mt-2.5 text-sm text-charcoal-soft leading-relaxed">
                {division.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
