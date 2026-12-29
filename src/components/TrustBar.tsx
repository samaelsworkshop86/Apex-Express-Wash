import { CarFront, Droplets, Star, Wind } from 'lucide-react';
import { useEffect, useState } from 'react';
import { TRUST_STATS, type TrustStat } from '../data/siteData';
import { usePrefersReducedMotion, useRevealOnScroll } from '../hooks/useReveal';

function StatIcon({ type }: { type: TrustStat['icon'] }) {
  if (type === 'car') {
    return <CarFront className="w-8 h-8 text-[#00A8E8] shrink-0" strokeWidth={2} aria-hidden="true" />;
  }
  if (type === 'droplet') {
    return <Droplets className="w-8 h-8 text-[#00A8E8] shrink-0" strokeWidth={2} aria-hidden="true" />;
  }
  if (type === 'vacuum') {
    return <Wind className="w-8 h-8 text-[#00A8E8] shrink-0" strokeWidth={2} aria-hidden="true" />;
  }
  // Clean geometric Google "G" mark matching mockup
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function CountUpValue({
  target,
  decimals = 0,
  suffix,
  active,
  reducedMotion,
}: {
  target: number;
  decimals?: number;
  suffix: string;
  active: boolean;
  reducedMotion: boolean;
}) {
  const [value, setValue] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (reducedMotion || !active) {
      if (reducedMotion) setValue(target);
      return;
    }

    const duration = 1200;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target, reducedMotion]);

  const formatted =
    decimals > 0
      ? value.toFixed(decimals)
      : Math.round(value).toLocaleString('en-US');

  return (
    <span className="font-display text-2xl sm:text-[28px] font-extrabold text-[#0B132B] leading-none tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

export function TrustBar() {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>(0.15);
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      aria-label="Key trust metrics"
      className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-10"
    >
      <div
        ref={ref}
        className="rounded-2xl bg-white shadow-xl shadow-[#0B132B]/10 border border-slate-200/80 px-4 py-5 sm:px-8 sm:py-6"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-4 lg:gap-0 lg:divide-x lg:divide-slate-200">
          {TRUST_STATS.map((stat) => (
            <div
              key={stat.id}
              className="flex items-center justify-center lg:justify-center gap-3.5 px-2 lg:px-5"
            >
              <StatIcon type={stat.icon} />
              <div className="flex flex-col">
                <CountUpValue
                  target={stat.target}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                  active={isVisible}
                  reducedMotion={reducedMotion}
                />
                <div className="mt-1.5 flex items-center gap-1.5 flex-wrap">
                  <span className="text-[13px] sm:text-sm font-medium text-slate-600 whitespace-nowrap">
                    {stat.label}
                  </span>
                  {stat.showStars && (
                    <span className="inline-flex items-center gap-0.5 text-[#FFB703]" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star key={idx} className="w-3 h-3 fill-current" aria-hidden="true" />
                      ))}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
