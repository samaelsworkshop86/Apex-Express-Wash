interface BrandLogoProps {
  inverted?: boolean;
  className?: string;
}

export function BrandLogo({ inverted = true, className = '' }: BrandLogoProps) {
  const wordmarkColor = inverted ? 'text-white' : 'text-[#0B132B]';
  const subColor = inverted ? 'text-slate-200/90' : 'text-slate-600';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="38"
        height="34"
        viewBox="0 0 44 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="apexCyanGrad" x1="4" y1="34" x2="36" y2="2" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0082B8" />
            <stop offset="55%" stopColor="#00A8E8" />
            <stop offset="100%" stopColor="#72D9FF" />
          </linearGradient>
        </defs>
        <path
          d="M20.5 3L5.5 32.5H12.8L20.5 16.6L28.2 32.5H35.5L20.5 3Z"
          fill="url(#apexCyanGrad)"
        />
        <path
          d="M2.5 29.8C10.8 22.8 25.5 18.4 41.2 17.5C29.4 20.8 18.8 25.6 9.5 33.4L2.5 29.8Z"
          fill={inverted ? '#FFFFFF' : '#0B132B'}
        />
        <path
          d="M14.2 30.8C20.4 26.8 28.4 24.4 37.8 23.6L34.5 27.6C27.2 28.3 20.6 30.4 14.2 33.8V30.8Z"
          fill="#00A8E8"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[21px] sm:text-[23px] font-extrabold tracking-[0.06em] italic ${wordmarkColor}`}
        >
          APEX
        </span>
        <span
          className={`text-[9.5px] font-semibold tracking-[0.14em] uppercase mt-0.5 whitespace-nowrap ${subColor}`}
        >
          Express Wash &amp; Detail
        </span>
      </span>
    </span>
  );
}
