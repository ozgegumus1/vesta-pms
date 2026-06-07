import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import type { Toast as ToastType } from '../../types';

interface ToastContainerProps {
  toasts: ToastType[];
  onDismiss: (id: string) => void;
}

const ICONS = {
  success: CheckCircle2,
  info: Info,
  warning: AlertTriangle,
};

const STYLES = {
  success: 'border-emerald-500/30 bg-zinc-800/90 text-emerald-300',
  info: 'border-indigo-500/30 bg-zinc-800/90 text-indigo-300',
  warning: 'border-amber-500/30 bg-zinc-800/90 text-amber-300',
};

const ICON_STYLES = {
  success: 'text-emerald-400',
  info: 'text-indigo-400',
  warning: 'text-amber-400',
};

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {toasts.map((toast) => {
        const Icon = ICONS[toast.type];
        return (
          <div
            key={toast.id}
            className={`animate-toast-in flex min-w-[300px] items-center gap-3 rounded-2xl border px-4 py-3 shadow-lg shadow-black/30 backdrop-blur-xl ${STYLES[toast.type]}`}
          >
            <Icon className={`h-5 w-5 shrink-0 ${ICON_STYLES[toast.type]}`} />
            <p className="flex-1 text-sm font-medium">{toast.message}</p>
            <button
              onClick={() => onDismiss(toast.id)}
              className="rounded-lg p-1 text-zinc-500 transition-colors hover:bg-zinc-700/50 hover:text-zinc-300"
              aria-label="Kapat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
