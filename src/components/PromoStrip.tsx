import { ArrowRight, CheckCircle2, Gift } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useRevealOnScroll } from '../hooks/useReveal';

interface PromoStripProps {
  onSuccessToast: (offerLabel: string, email: string) => void;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function PromoStrip({ onSuccessToast }: PromoStripProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>(0.15);
  const [selectedOffer, setSelectedOffer] = useState<'$5 Off First Wash' | 'Free Ceramic Upgrade'>(
    'Free Ceramic Upgrade'
  );
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<{ email: string; code: string; offer: string } | null>(
    null
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim().toLowerCase();

    if (!cleaned || !EMAIL_RE.test(cleaned)) {
      setError('Please enter a valid email address so we can send your wash voucher.');
      return;
    }

    setError('');
    const code = selectedOffer === 'Free Ceramic Upgrade' ? 'APEX-CERAMIC' : 'APEX-SAVE5';

    try {
      const existingRaw = localStorage.getItem('apex_promo_leads');
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      const next = [
        ...existing,
        { email: cleaned, offer: selectedOffer, code, createdAt: new Date().toISOString() },
      ];
      localStorage.setItem('apex_promo_leads', JSON.stringify(next));
    } catch {
      // ignore storage quota errors in restricted browsing modes
    }

    setSubmitted({ email: cleaned, code, offer: selectedOffer });
    setEmail('');
    onSuccessToast(selectedOffer, cleaned);
  };

  return (
    <section
      id="claim-offer"
      aria-labelledby="promo-heading"
      className="py-16 sm:py-20 bg-[#0B132B] text-white relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_15%_50%,rgba(0,168,232,0.22),transparent_50%),radial-gradient(circle_at_88%_30%,rgba(0,168,232,0.14),transparent_48%)]"
      />

      <div
        ref={ref}
        className={`reveal ${isVisible ? 'is-visible' : ''} relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8`}
      >
        <div className="rounded-3xl bg-white/[0.06] backdrop-blur-md border border-white/15 p-7 sm:p-10 lg:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#72D9FF] mb-3">
                <Gift className="w-4 h-4" aria-hidden="true" />
                First Visit Exclusive
              </div>
              <h2
                id="promo-heading"
                className="font-display font-extrabold text-white tracking-[-0.02em] leading-[1.15] text-[clamp(1.7rem,3vw,2.35rem)]"
              >
                Get $5 Off or a Free Ceramic Upgrade on Your First Visit
              </h2>
              <p className="mt-3 text-[15.5px] text-slate-300 leading-[1.65]">
                Pick your welcome reward and we&apos;ll send your instant barcode voucher. Just show
                it at the pay kiosk—takes under 10 seconds.
              </p>
            </div>

            <div className="lg:col-span-6">
              {submitted ? (
                <div
                  role="status"
                  className="rounded-2xl bg-[#00A8E8]/15 border border-[#00A8E8]/50 p-6 space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#72D9FF] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        Voucher Unlocked!
                      </h3>
                      <p className="text-sm text-slate-200 mt-1">
                        Your <strong>{submitted.offer}</strong> demo voucher is ready for{' '}
                        <span className="underline">{submitted.email}</span>.
                      </p>
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#0B132B]/70 border border-white/15 px-4 py-3 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-slate-300 uppercase tracking-wider">
                      Demo Code
                    </span>
                    <span className="font-display font-extrabold text-[#FFB703] tracking-wider text-base tabular-nums">
                      {submitted.code}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="text-sm font-semibold text-[#72D9FF] hover:text-white transition-colors cursor-pointer"
                  >
                    Claim for another email address
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Offer Selection */}
                  <div
                    role="group"
                    aria-label="Choose your first-visit offer"
                    className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                  >
                    {(['Free Ceramic Upgrade', '$5 Off First Wash'] as const).map((offer) => {
                      const active = selectedOffer === offer;
                      return (
                        <button
                          key={offer}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedOffer(offer)}
                          className={`rounded-xl px-4 py-3 text-sm font-semibold border transition-colors text-center cursor-pointer ${
                            active
                              ? 'bg-[#00A8E8] border-[#00A8E8] text-white shadow-md shadow-[#00A8E8]/25'
                              : 'bg-white/5 border-white/20 text-slate-200 hover:bg-white/10'
                          }`}
                        >
                          {offer}
                        </button>
                      );
                    })}
                  </div>

                  {/* Email Input + Submit */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <label htmlFor="promo-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="promo-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? 'promo-email-error' : undefined}
                      className="flex-1 rounded-full bg-white text-[#0B132B] placeholder:text-slate-500 px-5 py-3.5 text-[15px] font-medium border border-transparent focus:border-[#00A8E8] focus:outline-none focus:ring-2 focus:ring-[#00A8E8]/50"
                    />
                    <button
                      type="submit"
                      className="btn-shimmer inline-flex items-center justify-center gap-2 rounded-full bg-[#00A8E8] hover:bg-[#0094CC] text-white font-semibold text-[15px] px-6 py-3.5 shadow-lg shadow-[#00A8E8]/35 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        Claim Offer
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </button>
                  </div>

                  {error && (
                    <p
                      id="promo-email-error"
                      role="alert"
                      className="text-sm font-medium text-[#FFD166] pl-2"
                    >
                      {error}
                    </p>
                  )}

                  <p className="text-xs text-slate-300/90 pl-1">
                    No spam. One-time demo voucher valid for new local visitors.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
