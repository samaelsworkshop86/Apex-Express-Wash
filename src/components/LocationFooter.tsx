import { Check, Clock, Copy, MapPin, Navigation, Phone } from 'lucide-react';
import { useState } from 'react';
import { BUSINESS_INFO } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

interface LocationFooterProps {
  onCopiedAddress: () => void;
  onClaimOffer: () => void;
}

const FOOTER_LINKS = [
  { label: 'Packages', href: '#packages' },
  { label: 'Unlimited Club', href: '#unlimited-club' },
  { label: 'Results', href: '#results' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Location', href: '#location' },
];

export function LocationFooter({ onCopiedAddress, onClaimOffer }: LocationFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.fullAddress);
    } catch {
      // clipboard API fallback not needed beyond confirmation
    }
    setCopied(true);
    onCopiedAddress();
    window.setTimeout(() => setCopied(false), 2400);
  };

  const scrollTo = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <section
        id="location"
        aria-labelledby="location-heading"
        className="water-mist-bg py-20 sm:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: Address, Hours, Phone, Quick Actions */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div>
                <h2
                  id="location-heading"
                  className="font-display font-extrabold text-[#0B132B] tracking-[-0.02em] leading-[1.15] text-[clamp(1.85rem,3.4vw,2.6rem)]"
                >
                  Visit Our Express Lane Today
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-[1.65]">
                  Easy pull-in access right off the main boulevard with dedicated Unlimited Member
                  lanes and 20 covered vacuum bays out back.
                </p>

                <div className="mt-8 space-y-5">
                  {/* Address */}
                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-[#00A8E8]/15 text-[#0082B8] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Address (Demo Placeholder)
                      </p>
                      <p className="font-display text-lg font-bold text-[#0B132B] mt-0.5">
                        {BUSINESS_INFO.addressLine1}
                      </p>
                      <p className="text-sm text-slate-600">{BUSINESS_INFO.addressLine2}</p>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-[#00A8E8]/15 text-[#0082B8] flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Operating Hours
                      </p>
                      <p className="font-semibold text-[#0B132B] mt-0.5 tabular-nums">
                        {BUSINESS_INFO.hoursWeekday}
                      </p>
                      <p className="text-sm text-slate-600 tabular-nums">
                        {BUSINESS_INFO.hoursSunday}
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-[#00A8E8]/15 text-[#0082B8] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Phone (Demo Placeholder)
                      </p>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="font-display text-lg font-bold text-[#0082B8] hover:text-[#0B132B] transition-colors mt-0.5 inline-block tabular-nums"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                      <p className="text-sm text-slate-600">Tap to call on mobile devices</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0B132B] hover:bg-[#132044] text-white font-semibold text-sm px-6 py-3 transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#00A8E8]" aria-hidden="true" />
                  Call {BUSINESS_INFO.phoneDisplay}
                </a>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-slate-100 text-[#0B132B] border border-slate-300 font-semibold text-sm px-5 py-3 transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#0082B8]" aria-hidden="true" />
                      Address Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-slate-500" aria-hidden="true" />
                      Copy Address
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Column: Stylized Local Vector Map Container */}
            <div className="lg:col-span-7">
              <div className="relative h-full min-h-[340px] rounded-2xl overflow-hidden bg-[#0E1B36] border border-slate-300/70 shadow-xl shadow-[#0B132B]/12">
                {/* Stylized Road Grid SVG */}
                <svg
                  viewBox="0 0 800 480"
                  role="img"
                  aria-label="Stylized map showing Apex Express Wash & Detail at 1234 Shine Way near Exit 14 and Park Avenue"
                  className="w-full h-full object-cover"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <rect width="800" height="480" fill="#0F1E3A" />
                  {/* Subtle blocks */}
                  <g fill="#16294C">
                    <rect x="30" y="30" width="160" height="120" rx="14" />
                    <rect x="230" y="30" width="210" height="120" rx="14" />
                    <rect x="490" y="30" width="280" height="120" rx="14" />
                    <rect x="30" y="200" width="160" height="140" rx="14" />
                    <rect x="230" y="200" width="210" height="140" rx="14" />
                    <rect x="490" y="200" width="150" height="140" rx="14" />
                    <rect x="670" y="200" width="100" height="140" rx="14" />
                    <rect x="30" y="380" width="410" height="75" rx="14" />
                    <rect x="490" y="380" width="280" height="75" rx="14" />
                  </g>
                  {/* Minor Roads */}
                  <g stroke="#223B66" strokeWidth="12" fill="none">
                    <line x1="210" y1="0" x2="210" y2="480" />
                    <line x1="655" y1="0" x2="655" y2="480" />
                    <line x1="0" y1="360" x2="800" y2="360" />
                  </g>
                  {/* Main Arterial Roads */}
                  <g stroke="#2C4C80" strokeWidth="26" fill="none">
                    <line x1="0" y1="175" x2="800" y2="175" />
                    <line x1="465" y1="0" x2="465" y2="480" />
                  </g>
                  {/* Dashed Centerlines */}
                  <g stroke="#00A8E8" strokeOpacity="0.45" strokeWidth="2.5" strokeDasharray="14 12" fill="none">
                    <line x1="0" y1="175" x2="800" y2="175" />
                    <line x1="465" y1="0" x2="465" y2="480" />
                  </g>
                  {/* Express Approach Highlight */}
                  <path
                    d="M110 175 L465 175 L465 268 L532 268"
                    stroke="#00A8E8"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  {/* Park & Landscaping Hint */}
                  <rect x="52" y="220" width="115" height="96" rx="12" fill="#133A4A" />
                  {/* Road Labels */}
                  <text x="82" y="164" fill="#CBD5E1" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="700" letterSpacing="1">
                    SHINE WAY (MAIN BLVD)
                  </text>
                  <text
                    x="445"
                    y="108"
                    fill="#CBD5E1"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontSize="13"
                    fontWeight="700"
                    transform="rotate(-90 445 108)"
                    letterSpacing="1"
                  >
                    EXPRESS PKWY
                  </text>
                  <text x="515" y="422" fill="#94A3B8" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="600">
                    20 Covered Vacuum Stalls →
                  </text>
                  {/* Glowing Location Marker */}
                  <circle cx="536" cy="268" r="38" fill="#00A8E8" fillOpacity="0.18" />
                  <circle cx="536" cy="268" r="22" fill="#00A8E8" fillOpacity="0.32" />
                  <circle cx="536" cy="268" r="11" fill="#00A8E8" stroke="#FFFFFF" strokeWidth="4" />
                </svg>

                {/* Floating Map Info Card */}
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm rounded-xl bg-[#0B132B]/92 backdrop-blur-md border border-white/15 p-4 text-white shadow-xl flex items-center justify-between gap-4">
                  <div>
                    <p className="font-display font-bold text-sm">Apex Express Wash &amp; Detail</p>
                    <p className="text-xs text-slate-300 mt-0.5">{BUSINESS_INFO.addressLine1} · Demo Location</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#00A8E8] hover:bg-[#0094CC] text-white text-xs font-semibold px-3.5 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                    Directions
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Footer */}
      <footer className="bg-[#0B132B] text-slate-300 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5 space-y-4">
              <BrandLogo inverted />
              <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
                Showroom shine in under 3 minutes with eco-friendly pH-balanced soaps, soft-touch
                or touchless tunnel options, and 20 free industrial vacuum stalls.
              </p>
              <button
                type="button"
                onClick={onClaimOffer}
                className="inline-flex items-center gap-2 rounded-full bg-[#00A8E8] hover:bg-[#0094CC] text-white text-sm font-semibold px-5 py-2.5 transition-colors cursor-pointer btn-shimmer"
              >
                <span className="relative z-10">Claim First Wash Free</span>
              </button>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(link.href);
                      }}
                      className="text-slate-300 hover:text-[#72D9FF] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-sm">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
                Hours &amp; Contact
              </h3>
              <p className="text-slate-200 font-medium">{BUSINESS_INFO.fullAddress}</p>
              <p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="text-[#72D9FF] hover:text-white font-semibold transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>{' '}
                <span className="text-slate-400">(Demo)</span>
              </p>
              <p className="text-slate-300 tabular-nums pt-1">{BUSINESS_INFO.hoursWeekday}</p>
              <p className="text-slate-300 tabular-nums">{BUSINESS_INFO.hoursSunday}</p>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} Apex Express Wash &amp; Detail. All rights reserved.</p>
            <p>{BUSINESS_INFO.demoNotice}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
