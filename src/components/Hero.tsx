import { ArrowRight, CalendarDays, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ASSETS } from '../data/siteData';
import { usePrefersReducedMotion } from '../hooks/useReveal';

interface HeroProps {
  onViewUnlimited: () => void;
  onBookSingle: () => void;
}

export function Hero({ onViewUnlimited, onBookSingle }: HeroProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [parallaxY, setParallaxY] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setParallaxY(0);
      return;
    }

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 640);
        setParallaxY(y * 0.16);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [reducedMotion]);

  return (
    <section
      id="top"
      aria-label="Apex Express Wash and Detail Hero"
      className="relative w-full overflow-hidden bg-[#0B132B] pt-16 sm:pt-[68px] lg:h-[70vh] lg:min-h-[540px] lg:max-h-[650px] flex flex-col justify-center"
    >
      {/* Hero Background Photo (Porsche night wash) with subtle parallax */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{
          transform: reducedMotion ? undefined : `translate3d(0, ${parallaxY}px, 0) scale(1.04)`,
          willChange: reducedMotion ? undefined : 'transform',
        }}
      >
        {!imgFailed ? (
          <img
            src={ASSETS.heroPorsche}
            alt="Deep blue Porsche Cayenne SUV illuminated under glowing cyan LED wash arches at Apex Express Wash & Detail at night"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-[68%_46%] sm:object-[64%_45%] lg:object-[62%_42%]"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#0B132B] via-[#13294B] to-[#005B84]" />
        )}
      </div>

      {/* Measured dark-left scrim for crisp WCAG AA white text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0B132B]/92 via-[#0B132B]/72 to-[#0B132B]/22"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/85 via-transparent to-[#0B132B]/45"
      />

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-8 pb-16 sm:pb-20 lg:pb-16">
        <div className="max-w-xl lg:max-w-[560px]">
          {/* Gold 5-Star Trust Badge */}
          <div className="hero-enter hero-delay-1 inline-flex items-center gap-2 rounded-full bg-[#0B132B]/65 backdrop-blur-md border border-white/20 px-3.5 py-1.5 mb-4">
            <span className="inline-flex items-center gap-0.5 text-[#FFB703]" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </span>
            <span className="text-xs sm:text-[13px] font-semibold text-white whitespace-nowrap">
              Rated 4.9/5 by 1,200+ Local Drivers
            </span>
          </div>

          {/* Exactly one H1 with signature cyan arc accent under "Under 3 Minutes." */}
          <h1 className="hero-enter hero-delay-2 font-display font-extrabold text-white tracking-[-0.025em] leading-[1.06] text-[clamp(2.1rem,4.3vw,3.45rem)]">
            Spotless Shine.
            <span className="block relative w-fit">
              Under 3 Minutes.
              <svg
                aria-hidden="true"
                viewBox="0 0 360 18"
                className="w-full h-3 sm:h-3.5 text-[#00A8E8] -mt-1 pointer-events-none"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M4 13C82 3 214 2 356 12"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="block">Zero Scratches.</span>
          </h1>

          {/* Subheadline */}
          <p className="hero-enter hero-delay-3 mt-4 text-base sm:text-[17px] text-slate-200 leading-[1.6] max-w-[500px]">
            Eco-friendly pH-balanced soaps, paint-safe soft-touch &amp; touchless options, and{' '}
            <strong className="font-semibold text-white">FREE</strong> industrial vacuums with every
            wash.
          </p>

          {/* Dual CTAs */}
          <div className="hero-enter hero-delay-4 mt-6 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onViewUnlimited}
              className="btn-shimmer inline-flex items-center justify-center gap-2 rounded-full bg-[#00A8E8] hover:bg-[#0094CC] text-white font-semibold text-[15px] px-6 py-3 shadow-lg shadow-[#00A8E8]/35 transition-colors whitespace-nowrap cursor-pointer"
            >
              <span className="relative z-10 inline-flex items-center gap-2">
                View Unlimited Plans
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={onBookSingle}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0B132B]/45 hover:bg-white/15 backdrop-blur-sm border border-white/60 text-white font-semibold text-[15px] px-6 py-3 transition-colors whitespace-nowrap cursor-pointer"
            >
              <CalendarDays className="w-4 h-4 text-[#72D9FF]" aria-hidden="true" />
              Book Single Wash
            </button>
          </div>

          {/* Live Status Pill */}
          <div className="hero-enter hero-delay-5 mt-5 inline-flex items-center gap-2 rounded-full bg-[#0B132B]/70 backdrop-blur-md border border-white/15 px-4 py-1.5 text-[13px] font-medium text-slate-100">
            <span className="w-2 h-2 rounded-full bg-[#00D4AA] shrink-0" aria-hidden="true" />
            <span className="tabular-nums">Open Today • Current Wait: Under 2 Mins</span>
          </div>
        </div>
      </div>
    </section>
  );
}
