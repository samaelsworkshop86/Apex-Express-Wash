import { ArrowRight, Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BUSINESS_INFO } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onClaimOffer: () => void;
}

const NAV_LINKS = [
  { label: 'Packages', href: '#packages' },
  { label: 'Unlimited Club', href: '#unlimited-club' },
  { label: 'Results', href: '#results' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Location', href: '#location' },
];

export function Navbar({ onClaimOffer }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const handleLinkClick = (href: string) => {
    setDrawerOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#0B132B]/90 backdrop-blur-md border-b border-white/15 shadow-lg shadow-[#0B132B]/25'
            : 'bg-[#0B132B]/65 backdrop-blur-md border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[68px] flex items-center justify-between gap-6">
          <a
            href="#top"
            aria-label="Apex Express Wash & Detail Home"
            className="shrink-0 focus-visible:rounded-lg"
          >
            <BrandLogo inverted />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="text-[15px] font-medium text-white/90 hover:text-white transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#00A8E8] after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onClaimOffer}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#00A8E8] hover:bg-[#0094CC] text-white font-semibold text-sm px-5 py-2.5 transition-colors shadow-lg shadow-[#00A8E8]/30 whitespace-nowrap shrink-0 cursor-pointer btn-shimmer"
            >
              <span className="relative z-10 inline-flex items-center gap-1.5">
                Claim First Wash Free
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Menu className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-in navigation drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!drawerOpen}
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#0B132B]/70 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
          className={`absolute top-0 right-0 bottom-0 w-[min(86vw,340px)] bg-[#0B132B] text-white border-l border-white/10 shadow-2xl flex flex-col justify-between p-6 transition-transform duration-300 ease-out ${
            drawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <BrandLogo inverted />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="px-3 py-3.5 rounded-lg text-base font-medium text-slate-100 hover:bg-white/10 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-6 border-t border-white/10 space-y-3">
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                onClaimOffer();
              }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#00A8E8] hover:bg-[#0094CC] text-white font-semibold text-base px-5 py-3.5 transition-colors cursor-pointer btn-shimmer"
            >
              <span className="relative z-10 inline-flex items-center gap-2">
                Claim First Wash Free
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </button>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-white/25 text-white font-medium text-sm px-5 py-3 hover:bg-white/10 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#00A8E8]" aria-hidden="true" />
              Call {BUSINESS_INFO.phoneDisplay} (Demo)
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
