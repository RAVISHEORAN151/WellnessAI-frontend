import { useSelector } from 'react-redux'
import { Dumbbell, Flame } from 'lucide-react'
import Card from '../ui/Card'
import EmptyState from '../ui/EmptyState'
import { selectRecentWorkouts } from '../../store/selectors'
import { formatShortDate } from '../../utils/dateUtils'

export default function RecentActivityList() {
  const items = useSelector(selectRecentWorkouts)

  return (
    <Card className="flex h-full max-h-[24rem] flex-col overflow-hidden">
      <div className="m-4 flex items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold">Recent activity</h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Your latest workouts
          </p>
        </div>

        {items.length > 0 && (
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300">
            {items.length} {items.length === 1 ? 'workout' : 'workouts'}
          </span>
        )}
      </div>

      {items.length === 0 ? (
        <EmptyState
          title="No workouts yet"
          text="Logging workouts arrives on Day 3."
        />
      ) : (
        <ul className="divide-y divide-slate-100 dark:divide-white/10">
          {items.map((w) => (
            <li
              key={w.id}
              className="group flex items-center gap-3 px-4 py-3.5 m-1 transition-colors duration-200 hover:bg-slate-50 dark:hover:bg-white/5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-exercise/10 text-exercise transition-transform duration-300 group-hover:scale-110">
                <Dumbbell size={18} aria-hidden="true" />
              </span>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {w.type}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {formatShortDate(w.date)}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300">
                  {w.minutes} min
                </span>

                <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2 py-0.5 text-xs font-semibold text-orange-600 dark:bg-orange-400/10 dark:text-orange-300">
                  <Flame size={12} aria-hidden="true" />
                  {w.calories}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}