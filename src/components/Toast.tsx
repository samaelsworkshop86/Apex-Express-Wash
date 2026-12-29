import { CheckCircle2, Info, X } from 'lucide-react';
import { useEffect } from 'react';

export interface ToastMessage {
  id: number;
  title: string;
  description?: string;
  variant?: 'success' | 'info';
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(onDismiss, 4800);
    return () => window.clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 max-w-sm w-[calc(100vw-2.5rem)] toast-enter"
    >
      <div className="flex items-start gap-3 rounded-xl bg-[#0B132B] text-white p-4 shadow-2xl border border-[#00A8E8]/40">
        {toast.variant === 'info' ? (
          <Info className="w-5 h-5 text-[#00A8E8] shrink-0 mt-0.5" aria-hidden="true" />
        ) : (
          <CheckCircle2 className="w-5 h-5 text-[#00A8E8] shrink-0 mt-0.5" aria-hidden="true" />
        )}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold leading-snug">{toast.title}</p>
          {toast.description && (
            <p className="text-sm text-slate-300 mt-1 leading-snug">{toast.description}</p>
          )}
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="text-slate-400 hover:text-white transition-colors p-1 -m-1 rounded-md shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
