import { CheckCircle2, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { WASH_PLANS, type WashPlan } from '../data/siteData';
import type { BillingMode } from './PricingSection';

interface BookingModalProps {
  open: boolean;
  initialPlan: WashPlan;
  initialMode: BillingMode;
  onClose: () => void;
  onConfirmed: (summary: string) => void;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function BookingModal({
  open,
  initialPlan,
  initialMode,
  onClose,
  onConfirmed,
}: BookingModalProps) {
  const [planId, setPlanId] = useState<WashPlan['id']>(initialPlan.id);
  const [mode, setMode] = useState<BillingMode>(initialMode);
  const [washType, setWashType] = useState<'Soft-Touch' | 'Touchless'>('Soft-Touch');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [plate, setPlate] = useState('');
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setPlanId(initialPlan.id);
      setMode(initialMode);
      setError('');
      setConfirmation(null);
    }
  }, [open, initialPlan, initialMode]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const selectedPlan = WASH_PLANS.find((p) => p.id === planId) ?? WASH_PLANS[2];
  const price = mode === 'monthly' ? selectedPlan.monthlyPrice : selectedPlan.singlePrice;
  const priceLabel = `${Number.isInteger(price) ? `$${price}` : `$${price.toFixed(2)}`}${
    mode === 'monthly' ? '/mo' : ''
  }`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!EMAIL_RE.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    const passCode = `APX-${Math.floor(100000 + Math.random() * 900000)}`;
    const record = {
      passCode,
      plan: selectedPlan.name,
      mode,
      washType,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      plate: plate.trim().toUpperCase(),
      priceLabel,
      createdAt: new Date().toISOString(),
    };
    try {
      const prev = JSON.parse(localStorage.getItem('apex_demo_bookings') || '[]');
      localStorage.setItem('apex_demo_bookings', JSON.stringify([...prev, record]));
    } catch {
      // ignore storage errors
    }
    setConfirmation(passCode);
    onConfirmed(`${selectedPlan.name} (${mode === 'monthly' ? 'Unlimited' : 'Single'}) pass ${passCode} reserved.`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="absolute inset-0 bg-[#0B132B]/75 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-lg rounded-2xl bg-white text-[#0B132B] shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] overflow-y-auto">
        <div className="bg-[#0B132B] text-white px-6 py-5 flex items-center justify-between gap-4">
          <div>
            <h2 id="booking-modal-title" className="font-display text-xl font-extrabold">
              {mode === 'monthly' ? 'Join Unlimited Wash Club' : 'Book Single Express Wash'}
            </h2>
            <p className="text-xs text-slate-300 mt-0.5">
              Demo reservation flow — no payment card required.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          {confirmation ? (
            <div className="text-center space-y-4 py-4">
              <div className="w-14 h-14 rounded-full bg-[#00A8E8]/15 text-[#00A8E8] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-extrabold text-[#0B132B]">
                You&apos;re All Set!
              </h3>
              <p className="text-sm text-slate-600 max-w-sm mx-auto">
                Show this demo confirmation code at our express pay lane for{' '}
                <strong>{selectedPlan.name}</strong> ({washType} mode).
              </p>
              <div className="rounded-xl bg-[#F4F7FA] border border-slate-200 py-3.5 px-5 inline-flex flex-col items-center">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Demo Pass Code
                </span>
                <span className="font-display text-2xl font-extrabold text-[#0B132B] tracking-wider tabular-nums mt-0.5">
                  {confirmation}
                </span>
              </div>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-[#0B132B] hover:bg-[#132044] text-white font-semibold text-sm px-7 py-3 transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Billing Mode Toggle */}
              <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-[#F4F7FA] border border-slate-200">
                {(['monthly', 'single'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    className={`rounded-full py-2 text-xs font-bold transition-colors cursor-pointer ${
                      mode === m ? 'bg-[#0B132B] text-white' : 'text-slate-600 hover:text-[#0B132B]'
                    }`}
                  >
                    {m === 'monthly' ? 'Monthly Unlimited' : 'Single Wash'}
                  </button>
                ))}
              </div>

              {/* Plan Select + Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-plan" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Wash Package
                  </label>
                  <select
                    id="modal-plan"
                    value={planId}
                    onChange={(e) => setPlanId(e.target.value as WashPlan['id'])}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0B132B] focus:border-[#00A8E8] focus:outline-none"
                  >
                    {WASH_PLANS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Tunnel Mode
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Soft-Touch', 'Touchless'] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setWashType(t)}
                        className={`rounded-xl py-2.5 text-xs font-semibold border transition-colors cursor-pointer ${
                          washType === t
                            ? 'bg-[#00A8E8]/12 border-[#00A8E8] text-[#0082B8]'
                            : 'bg-white border-slate-300 text-slate-600 hover:border-slate-400'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="modal-name" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  Full Name
                </label>
                <input
                  id="modal-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B132B] focus:border-[#00A8E8] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-email" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Email
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B132B] focus:border-[#00A8E8] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="modal-plate" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    License Plate (Optional)
                  </label>
                  <input
                    id="modal-plate"
                    type="text"
                    value={plate}
                    onChange={(e) => setPlate(e.target.value)}
                    placeholder="7ABC123"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm uppercase text-[#0B132B] focus:border-[#00A8E8] focus:outline-none"
                  />
                </div>
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-red-600">
                  {error}
                </p>
              )}

              <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-slate-500">Demo Total</p>
                  <p className="font-display text-2xl font-extrabold text-[#0B132B] tabular-nums">
                    {priceLabel}
                  </p>
                </div>
                <button
                  type="submit"
                  className="btn-shimmer rounded-full bg-[#00A8E8] hover:bg-[#0094CC] text-white font-semibold text-sm px-6 py-3 shadow-lg shadow-[#00A8E8]/30 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span className="relative z-10">
                    {mode === 'monthly' ? 'Reserve Unlimited Pass' : 'Reserve Single Wash'}
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
