import { ArrowRight, Check, Droplets, Leaf, ShieldCheck } from 'lucide-react';
import { ASSETS } from '../data/siteData';
import { useRevealOnScroll } from '../hooks/useReveal';

interface WhyChooseUsProps {
  onExplorePlans: () => void;
}

const PILLARS = [
  {
    icon: Droplets,
    title: 'Spot-Free RO Rinse',
    description:
      'Every wash finishes with triple-stage reverse-osmosis purified water that removes dissolved minerals so glass and dark paint dry crystal clear.',
  },
  {
    icon: Leaf,
    title: 'Eco-Smart Water Filtration',
    description:
      'Our closed-loop reclamation system filters and recycles 92% of wash water on site while using biodegradable, pH-balanced detergents.',
  },
  {
    icon: ShieldCheck,
    title: 'Paint-Safe Foam & Microfiber Tech',
    description:
      'Closed-cell neoprene microfiber wraps repel grit instead of trapping it, and every bay offers a 100% touchless option for delicate finishes.',
  },
];

export function WhyChooseUs({ onExplorePlans }: WhyChooseUsProps) {
  const { ref: gridRef, isVisible: gridVisible } = useRevealOnScroll<HTMLDivElement>(0.1);
  const { ref: tunnelRef, isVisible: tunnelVisible } = useRevealOnScroll<HTMLDivElement>(0.1);
  const { ref: vacuumRef, isVisible: vacuumVisible } = useRevealOnScroll<HTMLDivElement>(0.1);

  return (
    <section
      id="why-apex"
      aria-labelledby="why-heading"
      className="py-20 sm:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <h2
            id="why-heading"
            className="font-display font-extrabold text-[#0B132B] tracking-[-0.02em] leading-[1.15] text-[clamp(1.85rem,3.4vw,2.75rem)]"
          >
            Built for Faster Visits and Safer Paint
          </h2>
          <p className="mt-3.5 text-base sm:text-[17px] text-slate-600 leading-[1.65]">
            Modern tunnel chemistry paired with shaded, full-service prep bays designed to get you
            back on the road spotless.
          </p>
        </div>

        {/* 3-Column Core Pillars Grid */}
        <div
          ref={gridRef}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                style={{ transitionDelay: `${idx * 80}ms` }}
                className={`reveal ${gridVisible ? 'is-visible' : ''} rounded-2xl bg-[#F4F7FA] border border-slate-200/80 p-7 transition-transform duration-300 hover:-translate-y-1`}
              >
                <div className="w-12 h-12 rounded-xl bg-[#00A8E8]/15 text-[#0082B8] flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6" strokeWidth={2.2} aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#0B132B]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[15px] text-slate-600 leading-[1.65]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Feature Spread 1: BMW Foam Tunnel Photo */}
        <div
          ref={tunnelRef}
          className={`reveal ${tunnelVisible ? 'is-visible' : ''} mt-16 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center`}
        >
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl overflow-hidden shadow-xl shadow-[#0B132B]/12 border border-slate-200 aspect-[16/10] bg-[#0B132B]">
              <img
                src={ASSETS.tunnelBmw}
                alt="BMW sedan engulfed in triple foam conditioning sheets inside the LED-lit Apex Express wash tunnel"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B132B] tracking-tight leading-[1.2]">
              Soft-Touch &amp; Touchless LED Express Tunnel
            </h3>
            <p className="text-base text-slate-600 leading-[1.7]">
              Roll through our 120-foot illuminated tunnel in under three minutes. High-volume
              triple foam sheets lift abrasive road film off your clear coat before heated air
              turbines leave every seam dry and drip-free.
            </p>
            <ul className="space-y-2.5">
              {[
                'pH-balanced foam pre-soak safe for matte & ceramic wraps',
                'Low-clearance belt conveyor protects oversized alloy rims',
                'Dual-mode gate lets drivers request touchless anytime',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] text-slate-700">
                  <Check className="w-5 h-5 text-[#00A8E8] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={onExplorePlans}
              className="inline-flex items-center gap-2 text-[#0082B8] hover:text-[#0B132B] font-semibold text-[15px] transition-colors pt-1 cursor-pointer"
            >
              Compare tunnel wash packages
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Feature Spread 2: Outdoor Vacuum Canopy Photo */}
        <div
          ref={vacuumRef}
          className={`reveal ${vacuumVisible ? 'is-visible' : ''} mt-16 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center`}
        >
          <div className="lg:col-span-5 space-y-5 order-2 lg:order-1">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B132B] tracking-tight leading-[1.2]">
              20 Shaded, Free Industrial Vacuum Stalls
            </h3>
            <p className="text-base text-slate-600 leading-[1.7]">
              Take your time finishing the interior under our wide blue-and-white shade canopy.
              Every stall is completely free with any single wash or Unlimited membership—never a
              coin slot or timer in sight.
            </p>
            <ul className="space-y-2.5">
              {[
                'Dual-turbine hoses reach every row of three-row SUVs',
                'Compressed air detail guns clear vents and cupholders',
                'All-weather mat clips and fresh microfiber towel carts',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] text-slate-700">
                  <Check className="w-5 h-5 text-[#00A8E8] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={onExplorePlans}
              className="inline-flex items-center gap-2 text-[#0082B8] hover:text-[#0B132B] font-semibold text-[15px] transition-colors pt-1 cursor-pointer"
            >
              See what&apos;s included with every wash
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="relative rounded-2xl overflow-hidden shadow-xl shadow-[#0B132B]/12 border border-slate-200 aspect-[16/10] bg-slate-100">
              <img
                src={ASSETS.vacuumCanopy}
                alt="Wide outdoor row of 20 shaded blue-and-white vacuum canopy stalls with vehicles using free industrial suction hoses"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
