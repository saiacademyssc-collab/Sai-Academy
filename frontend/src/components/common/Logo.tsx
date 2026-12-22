import saiLogoMark from '../../assets/sai-logo-mark.png';

interface LogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
}

export function Logo({ variant = 'dark', compact = false }: LogoProps) {
  const isLight = variant === 'light';

  return (
    <span className="inline-flex items-center gap-3 group select-none">
      <span
        className={`w-11 h-11 shrink-0 rounded-lg bg-white overflow-hidden flex items-center justify-center p-0.5 transition-shadow ${
          isLight
            ? 'border border-white/25 shadow-sm'
            : 'border border-line shadow-[0_1px_2px_rgba(0,0,0,0.05)] group-hover:border-primary/50'
        }`}
      >
        <img
          src={saiLogoMark}
          alt="SAI Academy official logo"
          className="w-full h-full object-contain"
        />
      </span>
      <span className="leading-none">
        <span
          className={`block font-display font-extrabold tracking-tight text-[18px] sm:text-[19px] ${
            isLight ? 'text-white' : 'text-charcoal'
          }`}
        >
          SAI <span className="text-primary">ACADEMY</span>
        </span>
        {!compact && (
          <span
            className={`block mt-1 font-display font-semibold text-[9.5px] tracking-[0.16em] uppercase ${
              isLight ? 'text-white/75' : 'text-muted'
            }`}
          >
            Learn • Grow • Achieve
          </span>
        )}
      </span>
    </span>
  );
}
