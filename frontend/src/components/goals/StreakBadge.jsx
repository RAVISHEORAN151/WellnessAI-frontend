import { useSelector } from 'react-redux'
import { Flame } from 'lucide-react'
import { selectTopStreak } from '../../store/selectors'
import { GOAL_METRIC_BY_KEY } from '../../utils/constants'

export default function StreakBadge() {
  const { metric, current } = useSelector(selectTopStreak)
  const label = metric
    ? GOAL_METRIC_BY_KEY[metric].label.toLowerCase()
    : ''

  return (
    <div className="flex items-center gap-2.5 rounded-b-xl border border-calories/15 bg-calories/5 px-3 py-2.5">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-calories/10 text-calories">
        <Flame size={16} aria-hidden="true" />
      </span>

      <div className="min-w-0">
        <p className="text-[11px] font-medium uppercase tracking-wide text-calories">
          Current streak
        </p>

        {current > 0 ? (
          <p className="truncate text-sm font-semibold">
            {current}-day {label} streak
          </p>
        ) : (
          <p className="truncate text-sm text-slate-600 dark:text-slate-300">
            Reach a goal today to start one
          </p>
        )}
      </div>
    </div>
  )
}