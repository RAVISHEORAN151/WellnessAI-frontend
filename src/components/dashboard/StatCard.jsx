import { memo } from 'react'
import { Check } from 'lucide-react'
import ProgressBar from '../ui/ProgressBar'

const fmt = (n) => Number(n ?? 0).toLocaleString('en-IN')

const StatCard = memo(function StatCard({
  label,
  value,
  target,
  unit,
  color,
  icon: Icon,
}) {
  const pct = target ? Math.min(100, Math.round((value / target) * 100)) : 0
  const done = pct >= 100

  return (
    <div
      style={{
        '--accent': `var(--color-${color})`,
        '--accent-soft': `color-mix(in srgb, var(--color-${color}) 15%, transparent)`,
      }}
      className="group relative h-full overflow-hidden rounded-3xl border border-slate-200/80 bg-linear-to-br from-white via-white to-slate-50 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl sm:p-5 dark:border-white/10 dark:from-card-dark dark:via-card-dark dark:to-slate-900/60 dark:hover:border-white/20"
    >
      {/* Soft accent glow */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[var(--accent)] opacity-10 blur-3xl transition-all duration-500 group-hover:scale-125 group-hover:opacity-20" />

      {/* Top highlight */}
      <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-white/80 to-transparent dark:via-white/20" />

      {/* Icon + label (left), target-reached check (right) */}
      <div className="relative mb-4 flex items-start justify-between">
        <div className="flex min-w-0 items-center gap-2.5">
          {Icon && (
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] ring-1 ring-inset ring-white/50 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 dark:ring-white/10">
              <Icon size={17} aria-hidden="true" />
            </span>
          )}

          <span className="truncate text-sm font-medium text-slate-500 dark:text-slate-400">
            {label}
          </span>
        </div>

        {done && (
          <span className="ml-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 shadow-sm dark:bg-emerald-400/10 dark:text-emerald-300">
            <Check size={15} role="img" aria-label="Target reached" />
          </span>
        )}
      </div>

      {/* Value */}
      <p className="relative truncate text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
        {fmt(value)}
      </p>

      {/* Target + percentage */}
      <div className="relative mb-3 mt-1 flex items-center justify-between text-xs">
        <span className="min-w-0 truncate text-slate-500 dark:text-slate-400">
          / {fmt(target)} {unit}
        </span>

        <span
          className={`ml-2 shrink-0 rounded-full px-2 py-0.5 font-semibold ${
            done
              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300'
              : 'bg-slate-100 text-slate-500 dark:bg-white/5 dark:text-slate-400'
          }`}
        >
          {pct}%
        </span>
      </div>

      {/* Progress bar */}
      <div className="relative">
        <ProgressBar value={pct} max={100} color={color} />
      </div>
    </div>
  )
})

export default StatCard