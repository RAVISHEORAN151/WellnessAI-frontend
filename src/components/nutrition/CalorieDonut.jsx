import { Flame } from 'lucide-react'
import Card from '../ui/Card'
import ProgressRing from '../ui/ProgressRing'
import { percent } from '../../utils/calc'

export default function CalorieDonut({
  consumed,
  goal,
  size = 200,
  strokeW = 25,
}) {
  const over = consumed - goal
  const isOver = over > 0
  const remaining = Math.max(goal - consumed, 0)

  return (
    <Card className="relative flex flex-col items-center overflow-hidden p-0">
      <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[var(--color-calories)] opacity-10 blur-3xl" />

      <div className="relative flex w-full items-start justify-between gap-3 px-4 pt-4">
        <div>
          <h3 className="text-base font-semibold">Calories today</h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Daily intake against your goal
          </p>
        </div>

        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
            isOver
              ? 'bg-red-50 text-red-600 dark:bg-red-400/10 dark:text-red-300'
              : 'bg-emerald-50 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300'
          }`}
        >
          <Flame size={12} aria-hidden="true" />
          {isOver ? `+${over}` : `${remaining} left`}
        </span>
      </div>

      <div className="relative mt-3 mb-3 flex flex-1 items-center justify-center">
        <ProgressRing
          value={percent(consumed, goal)}
          size={size}
          strokeWidth={strokeW}
          color={isOver ? 'var(--color-bad)' : 'var(--color-calories)'}
          ariaLabel={
            isOver
              ? `Over target by ${over} kilocalories`
              : `${consumed} of ${goal} kilocalories`
          }
        >
          <span
            className={`text-4xl font-bold tracking-tight ${
              isOver ? 'text-bad' : ''
            }`}
          >
            {consumed}
          </span>

          <span
            className={`mt-1 text-xs font-medium ${
              isOver ? 'text-bad' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {isOver ? `${over} kcal over` : `of ${goal} kcal`}
          </span>
        </ProgressRing>
      </div>

      <div className="relative grid w-full grid-cols-2 divide-x divide-slate-100 border-t border-slate-100 dark:divide-white/10 dark:border-white/10">
        <div className="px-4 py-3 text-center">
          <p className="text-[11px] uppercase tracking-wide text-slate-400 dark:text-slate-500">
            Goal
          </p>
          <p className="mt-0.5 text-sm font-semibold text-slate-700 dark:text-slate-200">
            {goal.toLocaleString('en-IN')} kcal
          </p>
        </div>

        <div className="px-4 py-3 text-center">
          <p className="text-[11px] uppercase tracking-wide text-slate-400 dark:text-slate-500">
            {isOver ? 'Over by' : 'Remaining'}
          </p>
          <p
            className={`mt-0.5 text-sm font-semibold ${
              isOver
                ? 'text-red-600 dark:text-red-400'
                : 'text-emerald-600 dark:text-emerald-300'
            }`}
          >
            {(isOver ? over : remaining).toLocaleString('en-IN')} kcal
          </p>
        </div>
      </div>
    </Card>
  )
}