import saiLogoMark from '../../assets/sai-logo-mark.png';

interface LogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
}

export function Logo({ variant = 'dark', compact = false }: LogoProps) {
  const isLight = variant === 'light';

  return (
    <span className="inline-flex items-center gap-3.5 group select-none">
      <span
        className={`shrink-0 rounded-lg bg-white overflow-hidden flex items-center justify-center p-1 transition-shadow ${
          compact
            ? 'w-12 h-12'
            : 'w-14 h-14 sm:w-[60px] sm:h-[60px]'
        } ${
          isLight
            ? 'border border-white/25 shadow-sm'
            : 'border border-line shadow-[0_1px_3px_rgba(0,0,0,0.06)] group-hover:border-primary/50'
        }`}
      >
        <img
          src={saiLogoMark}
          alt="SAI Academy — Sun Software College logo"
          className="w-full h-full object-contain"
        />
      </span>
      <span className="leading-none">
        <span
          className={`block font-display font-extrabold tracking-tight text-[19px] sm:text-[21px] ${
            isLight ? 'text-white' : 'text-charcoal'
          }`}
        >
          SAI <span className="text-primary">ACADEMY</span>
        </span>
        <span
          className={`block mt-1 font-display font-semibold text-[10px] sm:text-[10.5px] tracking-[0.06em] ${
            isLight ? 'text-white/85' : 'text-charcoal-soft'
          }`}
        >
          Sun Software College
        </span>
        {!compact && (
          <span
            className={`block mt-0.5 font-display font-bold text-[9.5px] tracking-[0.14em] uppercase ${
              isLight ? 'text-orange-300' : 'text-primary-dark'
            }`}
          >
            Since 2001
          </span>
        )}
      </span>
    </span>
  );
}
