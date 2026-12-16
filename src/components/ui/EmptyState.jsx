import { Inbox } from 'lucide-react'
import Button from './Button'

export default function EmptyState({
  title,
  text,
  actionLabel,
  onAction,
}) {
  return (
    <div className="relative flex flex-col items-center gap-3 overflow-hidden px-6 py-12 text-center">
      <div className="pointer-events-none absolute -top-10 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-emerald-400/10 blur-3xl" />

      <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 ring-1 ring-inset ring-white/50 dark:bg-white/5 dark:text-slate-500 dark:ring-white/10">
        <Inbox size={22} aria-hidden="true" />
      </span>

      <div className="relative">
        <p className="font-semibold text-slate-800 dark:text-slate-100">
          {title}
        </p>

        {text && (
          <p className="mt-1 max-w-sm text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            {text}
          </p>
        )}
      </div>

      {actionLabel && (
        <Button onClick={onAction} className="relative mt-1">
          {actionLabel}
        </Button>
      )}
    </div>
  )
}