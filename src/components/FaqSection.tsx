import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS } from '../data/siteData';
import { useRevealOnScroll } from '../hooks/useReveal';

export function FaqSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>(0.1);
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 sm:py-20 bg-white border-b border-slate-200/70"
    >
      <div
        ref={ref}
        className={`reveal ${isVisible ? 'is-visible' : ''} max-w-3xl mx-auto px-4 sm:px-6 lg:px-8`}
      >
        <div className="text-center">
          <h2
            id="faq-heading"
            className="font-display font-extrabold text-[#0B132B] tracking-[-0.02em] leading-[1.15] text-[clamp(1.7rem,3vw,2.3rem)]"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-2.5 text-base text-slate-600">
            Quick answers before you roll through the express tunnel.
          </p>
        </div>

        <div className="mt-9 divide-y divide-slate-200 border-y border-slate-200">
          {FAQ_ITEMS.map((item) => {
            const expanded = openId === item.id;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`${item.id}-panel`}
                    onClick={() => setOpenId(expanded ? '' : item.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left font-display text-[17px] font-bold text-[#0B132B] hover:text-[#0082B8] transition-colors cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#00A8E8] shrink-0 transition-transform duration-200 ${
                        expanded ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {expanded && (
                  <div
                    id={`${item.id}-panel`}
                    role="region"
                    className="pb-5 pr-8 text-[15.5px] text-slate-600 leading-[1.65]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
