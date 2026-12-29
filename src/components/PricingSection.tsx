import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { WASH_PLANS, type WashPlan } from '../data/siteData';
import { useRevealOnScroll } from '../hooks/useReveal';

export type BillingMode = 'monthly' | 'single';

interface PricingSectionProps {
  billingMode: BillingMode;
  onBillingModeChange: (mode: BillingMode) => void;
  onSelectPlan: (plan: WashPlan, mode: BillingMode) => void;
}

function formatPrice(price: number): string {
  return Number.isInteger(price) ? `$${price}` : `$${price.toFixed(2)}`;
}

export function PricingSection({
  billingMode,
  onBillingModeChange,
  onSelectPlan,
}: PricingSectionProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>(0.08);
  const isMonthly = billingMode === 'monthly';

  return (
    <section
      id="packages"
      aria-labelledby="pricing-heading"
      className="relative pt-14 sm:pt-18 pb-20 sm:pb-24 bg-white"
    >
      {/* Anchor target for Unlimited Club link */}
      <span id="unlimited-club" className="sr-only" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2
            id="pricing-heading"
            className="font-display font-extrabold text-[#0B132B] tracking-[-0.02em] leading-[1.15] text-[clamp(1.85rem,3.4vw,2.75rem)]"
          >
            Simple Plans for a Showroom Shine Every Day
          </h2>
          <p className="mt-3.5 text-base sm:text-[17px] text-slate-600 leading-[1.65]">
            Wash once or roll through daily with our Unlimited Wash Club. No contracts, no hidden
            fees, and 20 free vacuum stalls included with every visit.
          </p>

          {/* Working Monthly / Single Wash Segmented Toggle */}
          <div className="mt-8 inline-flex flex-col sm:flex-row items-center gap-3">
            <div
              role="group"
              aria-label="Select billing frequency"
              className="inline-flex items-center p-1.5 rounded-full bg-[#F4F7FA] border border-slate-200 shadow-inner"
            >
              <button
                type="button"
                aria-pressed={isMonthly}
                onClick={() => onBillingModeChange('monthly')}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  isMonthly
                    ? 'bg-[#0B132B] text-white shadow-md'
                    : 'text-slate-700 hover:text-[#0B132B]'
                }`}
              >
                Monthly Unlimited
              </button>
              <button
                type="button"
                aria-pressed={!isMonthly}
                onClick={() => onBillingModeChange('single')}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  !isMonthly
                    ? 'bg-[#0B132B] text-white shadow-md'
                    : 'text-slate-700 hover:text-[#0B132B]'
                }`}
              >
                Single Wash
              </button>
            </div>

            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wide transition-opacity duration-200 whitespace-nowrap ${
                isMonthly
                  ? 'bg-[#FFB703] text-[#0B132B] opacity-100'
                  : 'bg-[#F4F7FA] text-slate-600 opacity-90'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Save up to 60%
            </span>
          </div>
        </div>

        {/* 4 Pricing Cards Grid */}
        <div
          ref={ref}
          className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 xl:gap-5 items-stretch"
        >
          {WASH_PLANS.map((plan, idx) => {
            const isPopular = Boolean(plan.popular);
            const activePrice = isMonthly ? plan.monthlyPrice : plan.singlePrice;
            const noteText = isMonthly ? plan.monthlySavingsNote : plan.singleSavingsNote;
            const ctaText = isMonthly ? plan.ctaLabelMonthly : plan.ctaLabelSingle;

            return (
              <article
                key={plan.id}
                style={{ transitionDelay: `${idx * 75}ms` }}
                className={`reveal ${isVisible ? 'is-visible' : ''} relative flex flex-col rounded-2xl transition-transform duration-300 ${
                  isPopular
                    ? 'bg-[#0B132B] text-white border-2 border-[#00A8E8] shadow-[0_20px_50px_-12px_rgba(0,168,232,0.38)] xl:-translate-y-2 xl:scale-[1.03] z-10'
                    : 'bg-white text-[#0B132B] border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-1 rounded-full bg-[#FFB703] text-[#0B132B] text-[11px] font-extrabold uppercase tracking-[0.08em] px-3.5 py-1 shadow-md whitespace-nowrap">
                    Most Popular
                  </div>
                )}

                {/* Featured water-beading hood photo exclusively on the Ceramic Shield card */}
                {plan.featuredImage && (
                  <div className="relative h-36 w-full overflow-hidden rounded-t-[14px]">
                    <img
                      src={plan.featuredImage}
                      alt="Close-up of glossy dark car hood showing hydrophobic ceramic water beading after Ceramic Shield treatment"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-[#0B132B]/25 to-transparent"
                    />
                  </div>
                )}

                <div className={`flex flex-col flex-1 p-6 ${plan.featuredImage ? 'pt-3' : 'pt-7'}`}>
                  <h3
                    className={`font-display text-xl font-extrabold tracking-tight ${
                      isPopular ? 'text-white' : 'text-[#0B132B]'
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <p
                    className={`mt-1.5 text-sm leading-relaxed min-h-[2.75rem] ${
                      isPopular ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {plan.tagline}
                  </p>

                  {/* Dynamic Price Display */}
                  <div className="mt-5 pb-5 border-b border-current/10">
                    <div className="flex items-baseline gap-1">
                      <span
                        className={`font-display text-4xl font-extrabold tracking-tight tabular-nums ${
                          isPopular ? 'text-white' : 'text-[#0B132B]'
                        }`}
                      >
                        {formatPrice(activePrice)}
                      </span>
                      <span
                        className={`text-sm font-medium ${
                          isPopular ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        {isMonthly ? plan.monthlySuffix : '/ wash'}
                      </span>
                    </div>
                    <p
                      className={`mt-1.5 text-xs font-semibold ${
                        isPopular ? 'text-[#72D9FF]' : 'text-[#0082B8]'
                      }`}
                    >
                      {noteText}
                    </p>
                  </div>

                  {/* Feature Checkmark List */}
                  <ul className="mt-5 space-y-3 flex-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-[14px] leading-snug">
                        <span
                          className={`mt-0.5 w-4.5 h-4.5 rounded-full flex items-center justify-center shrink-0 ${
                            isPopular
                              ? 'bg-[#00A8E8]/25 text-[#72D9FF]'
                              : 'bg-[#00A8E8]/12 text-[#0082B8]'
                          }`}
                          aria-hidden="true"
                        >
                          <Check className="w-3 h-3" strokeWidth={3} />
                        </span>
                        <span className={isPopular ? 'text-slate-100' : 'text-slate-700'}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Plan CTA Button */}
                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => onSelectPlan(plan, billingMode)}
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-full font-semibold text-sm px-5 py-3.5 transition-colors whitespace-nowrap cursor-pointer ${
                        isPopular
                          ? 'btn-shimmer bg-[#00A8E8] hover:bg-[#0094CC] text-white shadow-lg shadow-[#00A8E8]/35'
                          : isMonthly
                            ? 'btn-shimmer bg-[#0B132B] hover:bg-[#132044] text-white'
                            : 'bg-[#F4F7FA] hover:bg-[#0B132B] text-[#0B132B] hover:text-white border border-slate-200'
                      }`}
                    >
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        {ctaText}
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-slate-600">
          Prices shown are demo placeholders. Unlimited plans renew monthly and can be paused or
          cancelled anytime online.
        </p>
      </div>
    </section>
  );
}
