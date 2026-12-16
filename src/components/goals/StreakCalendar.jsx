import { useSelector } from 'react-redux'
import {
  Check,
  Droplets,
  Flame,
  Footprints,
  Moon,
  Target,
} from 'lucide-react'

import Card from '../ui/Card'
import { selectStreak } from '../../store/selectors'
import { GOAL_METRIC_BY_KEY } from '../../utils/constants'

const plural = (value) => (value === 1 ? 'day' : 'days')

const METRIC_ICONS = {
  steps: Footprints,
  waterGlasses: Droplets,
  exerciseMin: Flame,
  sleepHours: Moon,
}

export default function StreakCalendar({ metric }) {
  const { current, best, target, last7 } = useSelector(selectStreak(metric))

  const goalMetric = GOAL_METRIC_BY_KEY[metric]
  const MetricIcon = METRIC_ICONS[metric] ?? Target
  const color = `var(--color-${goalMetric.color})`

  return (
    <Card className='p-4'>
      <div className="flex items-start gap-2.5">
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
          style={{
            backgroundColor: `color-mix(in srgb, ${color} 12%, transparent)`,
            color,
          }}
        >
          <MetricIcon size={17} aria-hidden="true" />
        </span>

        <div>
          <h3 className="text-base font-semibold">
            Streak: {goalMetric.label}
          </h3>

          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Reach {target} {goalMetric.unit} to keep it going.
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div
          className="rounded-xl border p-3"
          style={{
            borderColor: `color-mix(in srgb, ${color} 18%, transparent)`,
            backgroundColor: `color-mix(in srgb, ${color} 8%, transparent)`,
          }}
        >
          <p
            className="text-[11px] font-semibold uppercase tracking-wide"
            style={{ color }}
          >
            Current
          </p>

          <p className="mt-0.5 text-lg font-bold">
            {current}{' '}
            <span className="text-xs font-medium text-slate-400">
              {plural(current)}
            </span>
          </p>
        </div>

        <div className="rounded-xl border border-slate-100 p-3 dark:border-white/5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            Best
          </p>

          <p className="mt-0.5 text-lg font-bold">
            {best}{' '}
            <span className="text-xs font-medium text-slate-400">
              {plural(best)}
            </span>
          </p>
        </div>
      </div>

      <ol className="mt-5 grid grid-cols-7 gap-1" aria-label="Last 7 days">
        {last7.map((day, index) => (
          <li
            key={day.date}
            className="flex min-w-0 flex-col items-center gap-1.5"
          >
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors sm:h-9 sm:w-9  ${
                day.met
                  ? 'border-transparent text-white'
                  : 'border-slate-200 bg-slate-50 text-transparent dark:border-white/10 dark:bg-white/[0.03]'
              }`}
              style={day.met ? { backgroundColor: color } : undefined}
            >
              <Check size={16} aria-hidden="true" />
            </span>

           <span className="text-[10px] text-slate-500 sm:text-xs dark:text-slate-400">
              {index === last7.length - 1 ? 'Today' : day.label}
            </span>

            <span className="sr-only">
              {day.met ? 'Goal met' : 'Goal not met'}
            </span>
          </li>
        ))}
      </ol>
    </Card>
  )
}