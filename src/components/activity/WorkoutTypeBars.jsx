import { Dumbbell } from 'lucide-react'
import Card from '../ui/Card'
import ProgressBar from '../ui/ProgressBar'

export default function WorkoutTypeBars({ data }) {
  const max = Math.max(
    1,
    data.reduce((largest, item) => Math.max(largest, item.minutes), 0)
  )

  return (
    <Card>
      <div className="m-4">
        <h3 className="text-base font-semibold">By workout type</h3>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
          Minutes spent in each activity
        </p>
      </div>

      {data.length === 0 ? (
        <p className="m-4 text-sm text-slate-500 dark:text-slate-400">
          No workouts in this range.
        </p>
      ) : (
        <ul className="mx-4 mb-4 space-y-5">
          {data.map((item) => (
            <li key={item.type}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300">
                    <Dumbbell size={14} aria-hidden="true" />
                  </span>

                  <span className="truncate text-sm font-medium text-slate-700 dark:text-slate-200">
                    {item.type}
                  </span>
                </div>

                <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300">
                  {item.minutes} min
                </span>
              </div>

              <ProgressBar value={item.minutes} max={max} color="exercise" />
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}