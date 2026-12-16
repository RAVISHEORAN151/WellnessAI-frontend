import { createPortal } from 'react-dom'
import { AlertCircle, CheckCircle2, X } from 'lucide-react'

export default function ToastContainer({ toasts, onDismiss }) {
  return createPortal(
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-20 right-4 z-[60] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2 md:bottom-6"
    >
      {toasts.map((toast) => {
        const ok = toast.type !== 'error'
        const Icon = ok ? CheckCircle2 : AlertCircle

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 rounded-2xl border bg-white/95 p-3.5 text-sm shadow-xl backdrop-blur dark:bg-card-dark/95 ${
              ok ? 'border-ok/30' : 'border-bad/30'
            }`}
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                ok
                  ? 'bg-emerald-50 text-ok dark:bg-emerald-400/10'
                  : 'bg-red-50 text-bad dark:bg-red-400/10'
              }`}
            >
              <Icon size={17} aria-hidden="true" />
            </span>

            <p className="flex-1 pt-1 leading-relaxed text-slate-700 dark:text-slate-200">
              {toast.message}
            </p>

            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="mt-1 rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none dark:hover:bg-white/10 dark:hover:text-slate-200"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>
        )
      })}
    </div>,
    document.body
  )
}