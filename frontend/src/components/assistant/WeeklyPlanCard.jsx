import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { CalendarDays, RotateCcw } from 'lucide-react'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import { fetchPlan } from '../../store/chatSlice'

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const todayShort = () => DAY_NAMES[new Date().getDay()]

export default function WeeklyPlanCard() {
  const dispatch = useDispatch()
  const items = useSelector((state) => state.chat.plan.items)
  const status = useSelector((state) => state.chat.plan.status)
  const error = useSelector((state) => state.chat.plan.error)
  const today = todayShort()

  useEffect(() => {
    dispatch(fetchPlan())
  }, [dispatch])

  const hasItems = items.length > 0
  const failed = status === 'failed' && !hasItems

  return (
    <Card
      padded={false}
      className="flex h-full min-h-0 flex-col overflow-hidden"
    >
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-100 px-4 py-3 dark:border-white/10">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand dark:bg-accent/10 dark:text-accent">
            <CalendarDays size={17} aria-hidden="true" />
          </span>

          <div className="min-w-0">
            <h3 className="text-sm font-semibold">Weekly plan</h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Based on your last 7 days
            </p>
          </div>
        </div>

        {hasItems && (
          <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:bg-white/5 dark:text-slate-300">
            {items.length} days
          </span>
        )}
      </div>

      <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto">
        {failed ? (
          <div
            role="alert"
            className="flex flex-col items-center gap-3 px-4 py-8 text-center text-sm"
          >
            <p>{error ?? 'Something went wrong.'}</p>

            <button
              type="button"
              onClick={() => dispatch(fetchPlan())}
              className="inline-flex items-center gap-1.5 rounded-lg bg-bad px-3 py-1.5 text-xs font-medium text-white hover:bg-bad/90 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            >
              <RotateCcw size={13} aria-hidden="true" />
              Retry
            </button>
          </div>
        ) : !hasItems ? (
          <div
            className="animate-pulse space-y-4 p-4"
            aria-busy="true"
            aria-label="Loading plan"
          >
            {[1, 2, 3, 4, 5].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="h-7 w-11 rounded-lg bg-slate-200 dark:bg-white/10" />
                <div className="h-3 flex-1 rounded bg-slate-200 dark:bg-white/10" />
              </div>
            ))}
          </div>
        ) : (
          <ul className="divide-y divide-slate-100 dark:divide-white/10">
            {items.map((item) => {
              const isToday = item.day === today

              return (
                <li
                  key={item.day}
                  className={`flex items-start gap-3 px-4 py-3 transition-colors ${
                    isToday
                      ? 'bg-brand/[0.03] dark:bg-accent/[0.04]'
                      : 'hover:bg-slate-50/70 dark:hover:bg-white/[0.02]'
                  }`}
                >
                  <span
                    className={`flex h-7 w-11 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold uppercase tracking-wide ${
                      isToday
                        ? 'bg-brand text-white dark:bg-accent dark:text-slate-900'
                        : 'bg-slate-100 text-slate-500 dark:bg-white/5 dark:text-slate-400'
                    }`}
                  >
                    {item.day}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-center gap-2 text-sm font-medium">
                      {item.activity}
                      {isToday && <Badge tone="brand">Today</Badge>}
                    </p>

                    <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {item.tip}
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </Card>
  )
}