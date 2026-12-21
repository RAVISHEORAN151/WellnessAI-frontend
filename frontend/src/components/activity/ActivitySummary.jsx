import { Dumbbell, Footprints, Timer } from 'lucide-react'
import Card from '../ui/Card'

const fmt = (n) => n.toLocaleString('en-IN')

export default function ActivitySummary({ totalSteps, workoutCount, activeMinutes }) {
  const items = [
    {
      label: 'Total steps',
      value: fmt(totalSteps),
      color: 'steps',
      Icon: Footprints,
    },
    {
      label: 'Workouts',
      value: fmt(workoutCount),
      color: 'exercise',
      Icon: Dumbbell,
    },
    {
      label: 'Active minutes',
      value: fmt(activeMinutes),
      color: 'sleep',
      Icon: Timer,
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-6">
      {items.map(({ label, value, color, Icon }) => {
        const accent = `var(--color-${color})`

        return (
          <Card
            key={label}
            className="group relative overflow-hidden p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="relative p-4">
              <div className="flex items-center justify-between">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-xl ring-1 ring-inset ring-white/50 dark:ring-white/10"
                  style={{
                    color: accent,
                    backgroundColor: `color-mix(in srgb, ${accent} 15%, transparent)`,
                  }}
                >
                  <Icon size={18} aria-hidden="true" />
                </span>

                <span
                  className="h-1.5 w-1.5 rounded-full opacity-70"
                  style={{ backgroundColor: accent }}
                />
              </div>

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

            <span
              className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-10 blur-2xl transition-opacity duration-500 group-hover:opacity-20"
              style={{ backgroundColor: accent }}
            />
          </Card>
        )
      })}
    </div>
  )
}