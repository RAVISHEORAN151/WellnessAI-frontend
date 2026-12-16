import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { ArrowRight, Target } from 'lucide-react'
import Card from '../ui/Card'
import ProgressBar from '../ui/ProgressBar'
import StreakBadge from '../goals/StreakBadge'
import { selectGoalsWithProgress } from '../../store/selectors'
import { GOAL_METRIC_BY_KEY } from '../../utils/constants'

const fmt = (value) => Number(value).toLocaleString('en-IN')

export default function GoalMini() {
  const goals = useSelector(selectGoalsWithProgress)
  const top = goals.slice(0, 2)

  return (
    <Card className="flex h-full flex-col">
      <div className="m-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand dark:bg-accent/10 dark:text-accent">
            <Target size={17} aria-hidden="true" />
          </span>

          <div>
            <h3 className="text-base font-semibold">Goals</h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Your top priorities
            </p>
          </div>
        </div>

        <Link
          to="/goals"
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-200 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
        >
          View all
          <ArrowRight size={13} aria-hidden="true" />
        </Link>
      </div>

      {top.length === 0 ? (
        <div className="flex flex-1 flex-col justify-center rounded-xl border border-dashed border-slate-200 px-4 py-5 text-center dark:border-white/10">
          <p className="text-sm font-medium">No goals yet</p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Set a target to start tracking progress.
          </p>

          <Link
            to="/goals"
            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline dark:text-accent"
          >
            Create your first goal
            <ArrowRight size={12} aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <ul className="flex flex-1 flex-col justify-evenly gap-3">
          {top.map((goal) => {
            const metric = GOAL_METRIC_BY_KEY[goal.metric]

            return (
              <li
                key={goal.id}
                className=" border border-slate-100 p-3 transition-colors hover:border-slate-200 hover:bg-slate-50/60 dark:border-white/5 dark:hover:border-white/10 dark:hover:bg-white/[0.03]"
              >
                <div className="mb-2 flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{
                        backgroundColor: `var(--color-${metric.color})`,
                      }}
                      aria-hidden="true"
                    />
                    <span className="truncate text-sm font-medium">
                      {goal.title}
                    </span>
                  </div>

                  <span
                    className="shrink-0 text-sm font-semibold tabular-nums"
                    style={{ color: `var(--color-${metric.color})` }}
                  >
                    {goal.pct}%
                  </span>
                </div>

                <ProgressBar
                  value={goal.pct}
                  max={100}
                  color={metric.color}
                />

                <p className="mt-1.5 text-[11px] text-slate-400 dark:text-slate-500">
                  {fmt(goal.value)} / {fmt(goal.target)} {metric.unit}
                </p>
              </li>
            )
          })}
        </ul>
      )}

      <div className="mt-auto border-t border-slate-100 pt-4 dark:border-white/10">
        <StreakBadge />
      </div>
    </Card>
  )
}