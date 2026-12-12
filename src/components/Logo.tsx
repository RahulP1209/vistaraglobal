interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function Logo({ variant = 'dark', className = '' }: LogoProps) {
  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="14"
          fill={isLight ? '#FFFFFF' : '#0A1628'}
        />
        <path
          d="M16 19L28.5 46H35.5L48 19H40.6L32 38.4L23.4 19H16Z"
          fill={isLight ? '#0A1628' : '#FFFFFF'}
        />
        <circle cx="46.5" cy="18.5" r="3.5" fill="#2563EB" />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-[17px] font-bold tracking-tight ${
            isLight ? 'text-white' : 'text-navy-900'
          }`}
        >
          Vistara Global
        </span>
        <span
          className={`mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] ${
            isLight ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          Technology &amp; Consulting
        </span>
      </div>
    </div>
  );
}
