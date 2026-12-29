import { ArrowRight, Check, MoveHorizontal } from 'lucide-react';
import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { ASSETS } from '../data/siteData';
import { useRevealOnScroll } from '../hooks/useReveal';

interface BeforeAfterSliderProps {
  onTryCeramic: () => void;
}

export function BeforeAfterSlider({ onTryCeramic }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { ref: sectionRef, isVisible } = useRevealOnScroll<HTMLDivElement>(0.12);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((prev) => Math.max(4, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((prev) => Math.min(96, prev + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(4);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(96);
    }
  };

  return (
    <section
      id="results"
      aria-labelledby="results-heading"
      className="water-mist-bg py-20 sm:py-24 border-y border-slate-200/70"
    >
      <div
        ref={sectionRef}
        className={`reveal ${isVisible ? 'is-visible' : ''} max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Interactive Draggable Before / After Split Slider */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start">
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative w-full max-w-[540px] aspect-square rounded-2xl overflow-hidden shadow-2xl shadow-[#0B132B]/18 border border-slate-300/80 bg-[#0B132B] select-none touch-none cursor-ew-resize"
            >
              {/*
                BASE LAYER — AFTER (Clean right half of the single split BMW X5 photo).
                Source image is 1344x756 (16:9). Right half spans x = 50.3%..100% -> width: 201.2%, left: -101.2%.
                Cropping top -13% cleanly hides the photo's baked-in top "AFTER" tag while preserving full wheels & roofline.
              */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img
                  src={ASSETS.beforeAfterX5}
                  alt="Clean deep blue BMW X5 SUV after an Apex Express Ceramic Shield wash"
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="absolute max-w-none select-none"
                  style={{
                    width: '204%',
                    height: 'auto',
                    left: '-104%',
                    top: '-13.5%',
                  }}
                />
              </div>

              {/*
                CLIPPED OVERLAY — BEFORE (Dirty left half of the exact same BMW X5 photo).
                Mirrored horizontally inside its inner wrapper so the grille, headlight, wheel, and roofline
                align symmetrically with the clean right half as the user drags the divider across the SUV.
                Top -13.5% removes the photo's baked-in top "BEFORE" tag so zero reversed text is visible.
              */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{
                  clipPath: `inset(0 ${100 - position}% 0 0)`,
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{ transform: 'scaleX(-1)' }}
                >
                  <img
                    src={ASSETS.beforeAfterX5}
                    alt="Muddy, road-salt coated BMW X5 SUV before entering the Apex Express wash tunnel"
                    draggable={false}
                    referrerPolicy="no-referrer"
                    className="absolute max-w-none select-none"
                    style={{
                      width: '204%',
                      height: 'auto',
                      left: '0%',
                      top: '-13.5%',
                    }}
                  />
                </div>
              </div>

              {/* Corner Labels */}
              <span
                className="absolute top-4 left-4 z-10 pointer-events-none rounded-md bg-[#0B132B]/85 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-[0.08em] px-3 py-1.5 border border-white/15"
              >
                Before
              </span>
              <span
                className="absolute top-4 right-4 z-10 pointer-events-none rounded-md bg-[#00A8E8] text-white text-xs font-bold uppercase tracking-[0.08em] px-3 py-1.5 shadow-md"
              >
                After
              </span>

              {/* Draggable Divider Line & Accessible Slider Handle */}
              <div
                className="absolute top-0 bottom-0 z-20 w-[3px] bg-white shadow-[0_0_16px_rgba(0,168,232,0.85)] pointer-events-none"
                style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
              >
                <div
                  role="slider"
                  tabIndex={0}
                  aria-label="Drag to compare before and after wash results"
                  aria-valuemin={4}
                  aria-valuemax={96}
                  aria-valuenow={Math.round(position)}
                  onKeyDown={handleKeyDown}
                  className={`pointer-events-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#00A8E8] text-white border-[3px] border-white shadow-xl flex items-center justify-center transition-transform cursor-ew-resize ${
                    dragging ? 'scale-110' : 'hover:scale-105'
                  }`}
                >
                  <MoveHorizontal className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>
            </div>

            {/* Quick-jump view buttons for effortless tap testing */}
            <div className="mt-4 w-full max-w-[540px] flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-white border border-slate-200 shadow-xs">
                {[
                  { label: 'View Dirty', value: 92 },
                  { label: '50 / 50 Split', value: 50 },
                  { label: 'View Clean', value: 8 },
                ].map((preset) => {
                  const active = Math.abs(position - preset.value) < 6;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setPosition(preset.value)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#0B132B] text-white'
                          : 'text-slate-600 hover:text-[#0B132B] hover:bg-slate-100'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
              <span className="hidden sm:inline text-xs font-medium text-slate-500">
                Drag slider or use arrow keys
              </span>
            </div>
          </div>

          {/* Right Column Editorial Proof Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2
                id="results-heading"
                className="font-display font-extrabold text-[#0B132B] tracking-[-0.02em] leading-[1.15] text-[clamp(1.85rem,3.4vw,2.65rem)]"
              >
                Real Road Grime to Mirror Gloss in One Pass
              </h2>
              <p className="mt-4 text-base sm:text-[17px] text-slate-600 leading-[1.7] max-w-xl">
                Slide across the BMW X5 to inspect how our heated pH-balanced pre-soak, soft-touch
                microfiber curtains, and Ceramic Shield sealant dissolve mud, brake dust, and
                winter road film—without leaving a single swirl mark.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {[
                {
                  title: 'Heavy Mud & Salt Removal',
                  desc: 'High-pressure undercarriage jets and foaming arches flush baked-on grime.',
                },
                {
                  title: 'Hydrophobic Clear Coat',
                  desc: 'Graphene and ceramic polymers bead water for weeks after a single pass.',
                },
                {
                  title: 'Brake Dust Wheel Blast',
                  desc: 'Targeted rotating wheel scrubbers restore alloy rims and satin sidewalls.',
                },
                {
                  title: 'Spot-Free Air Finish',
                  desc: 'Purified RO rinse water dries crystal clear with zero mineral spotting.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl bg-white border border-slate-200/80 p-4 shadow-xs"
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      className="mt-1 w-5 h-5 rounded-full bg-[#00A8E8]/15 text-[#0082B8] flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <Check className="w-3.5 h-3.5" strokeWidth={2.75} />
                    </span>
                    <div>
                      <h3 className="font-display text-[15px] font-bold text-[#0B132B]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 leading-snug">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onTryCeramic}
                className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#00A8E8] hover:bg-[#0094CC] text-white font-semibold text-[15px] px-7 py-3.5 shadow-lg shadow-[#00A8E8]/30 transition-colors cursor-pointer"
              >
                <span className="relative z-10 inline-flex items-center gap-2">
                  Experience Ceramic Shield
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
