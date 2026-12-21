import { Clock3, Moon, Sparkles } from 'lucide-react'
import Card from '../ui/Card'
import { formatClock } from '../../utils/calc'

export default function SleepSummary({ avgSleep, qualityScore, bedtime }) {
  const accent = 'var(--color-sleep)'

  const items = [
    {
      label: 'Average sleep',
      value: avgSleep ? `${avgSleep.toFixed(1)} h` : '-',
      Icon: Moon,
    },
    {
      label: 'Quality score',
      value: qualityScore ? `${qualityScore} / 100` : '-',
      Icon: Sparkles,
    },
    {
      label: 'Avg bedtime',
      value: formatClock(bedtime),
      Icon: Clock3,
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-6">
      {items.map(({ label, value, Icon }) => (
        <Card
          key={label}
          className="group relative overflow-hidden p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="relative p-4">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-sleep)]/10 text-[var(--color-sleep)] ring-1 ring-inset ring-white/50 dark:ring-white/10"
            >
              <Icon size={18} aria-hidden="true" />
            </span>

            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
              {label}
            </p>
            <p
              className="mt-1 text-3xl font-bold tracking-tight"
              style={{ color: accent }}
            >
              {value}
            </p>
          </div>

          <span className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[var(--color-sleep)] opacity-10 blur-2xl transition-opacity duration-500 group-hover:opacity-20" />
        </Card>
      ))}
    </div>
  )
}