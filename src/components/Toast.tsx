import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import type { ToastMessage } from '../types/brainspark';

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  if (!toast) return null;

  const toneStyles =
    toast.tone === 'success'
      ? 'border-emerald-400/70 text-emerald-300'
      : toast.tone === 'error'
        ? 'border-rose-400/80 text-rose-300'
        : toast.tone === 'warning'
          ? 'border-amber-400/80 text-amber-300'
          : 'border-sky-400/70 text-sky-300';

  const Icon =
    toast.tone === 'success'
      ? CheckCircle2
      : toast.tone === 'error' || toast.tone === 'warning'
        ? AlertCircle
        : Info;

  return (
    <div className="pointer-events-none fixed bottom-toast-safe left-4 right-4 z-50 flex justify-center lg:bottom-6 lg:left-auto lg:right-6">
      <div
        role="status"
        aria-live="polite"
        className={`pixel-panel pointer-events-auto flex w-full max-w-md min-w-0 items-center justify-between gap-3 px-4 py-3 ${toneStyles}`}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <Icon className="h-4 w-4 shrink-0" />
          <p className="text-sm font-semibold leading-snug text-slate-100">{toast.text}</p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Fechar notificação"
          className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-black/10 hover:text-slate-100"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
