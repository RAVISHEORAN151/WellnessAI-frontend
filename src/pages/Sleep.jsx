import { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Moon, Trash2 } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import EmptyState from '../components/ui/EmptyState'
import SleepSummary from '../components/sleep/SleepSummary'
import SleepAreaChart from '../components/sleep/SleepAreaChart'
import SleepQualityRing from '../components/sleep/SleepQualityRing'
import SleepForm from '../components/sleep/SleepForm'
import useToast from '../hooks/useToast'
import { clearSleep, logSleep } from '../store/logsSlice'
import {
  selectAllLogs,
  selectLast7Days,
  selectTargets,
} from '../store/selectors'
import { average, averageBedtime, formatClock } from '../utils/calc'
import { formatShortDate, lastNDays } from '../utils/dateUtils'
import ErrorBoundary from '../components/ui/ErrorBoundary'

const QUALITY_LEVELS = [1, 2, 3, 4, 5]

export default function Sleep() {
  const dispatch = useDispatch()
  const { showToast } = useToast()
  const logs = useSelector(selectAllLogs)
  const chartData = useSelector(selectLast7Days)
  const target = useSelector(selectTargets).sleepHours

  const [formOpen, setFormOpen] = useState(false)
  const [deleting, setDeleting] = useState(null)

  const entries = useMemo(
    () =>
      logs
        .filter((log) => log.sleepHours > 0)
        .sort((a, b) => b.date.localeCompare(a.date)),
    [logs]
  )

  const stats = useMemo(() => {
    const week = new Set(lastNDays(7))
    const recent = entries.filter((log) => week.has(log.date))

    return {
      avgSleep: average(recent.map((log) => log.sleepHours)),
      qualityScore: Math.round(
        average(recent.map((log) => log.sleepQuality)) * 20
      ),
      bedtime: averageBedtime(recent.map((log) => log.bedtime)),
    }
  }, [entries])

  function save(values) {
    dispatch(logSleep(values))
    showToast('Sleep saved')
    setFormOpen(false)
  }

  function confirmDelete() {
    dispatch(clearSleep(deleting.date))
    showToast('Sleep entry deleted')
    setDeleting(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Sleep & recovery
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Track duration, quality, and bedtime consistency.
          </p>
        </div>

        <Button
          onClick={() => setFormOpen(true)}
          className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-br from-[var(--color-sleep)] to-indigo-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm ring-1 ring-inset ring-white/15 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:brightness-110 focus-visible:ring-2 focus-visible:ring-[var(--color-sleep)]/50 focus-visible:outline-none active:translate-y-0 active:scale-[0.98]"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/20 ring-1 ring-inset ring-white/20 transition-colors group-hover:bg-white/30">
            <Moon size={14} aria-hidden="true" />
          </span>
          Log sleep
        </Button>
      </div>

      <SleepSummary {...stats} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="min-w-0 h-full lg:col-span-2 [&>*]:h-full">
          <ErrorBoundary>
            <SleepAreaChart data={chartData} target={target} />
          </ErrorBoundary>
        </div>

        <div className="min-w-0 h-full [&>*]:h-full">
          <SleepQualityRing score={stats.qualityScore} />
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-4 py-3.5 dark:border-white/10">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-sleep)]/10 text-[var(--color-sleep)]">
              <Moon size={17} aria-hidden="true" />
            </span>

            <div>
              <h3 className="text-base font-semibold">Sleep log</h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Your recorded nights
              </p>
            </div>
          </div>

          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:bg-white/5 dark:text-slate-300">
            {entries.length} {entries.length === 1 ? 'entry' : 'entries'}
          </span>
        </div>

        {entries.length === 0 ? (
          <EmptyState
            title="No sleep entries yet"
            text="Log last night's sleep to see trends."
            actionLabel="Log sleep"
            onAction={() => setFormOpen(true)}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="text-[11px] uppercase tracking-wide text-slate-400 dark:text-slate-500">
                <tr className="border-b border-slate-100 dark:border-white/10">
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Duration</th>
                  <th className="px-4 py-3 font-medium">Quality</th>
                  <th className="px-4 py-3 font-medium">Bedtime</th>
                  <th className="px-4 py-3 text-right font-medium">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 dark:divide-white/10">
                {entries.map((log) => (
                  <tr
                    key={log.id}
                    className="transition-colors hover:bg-slate-50/70 dark:hover:bg-white/[0.03]"
                  >
                    <td className="px-4 py-3 font-medium">
                      {formatShortDate(log.date)}
                    </td>

                    <td className="px-4 py-3">
                      <span className="font-semibold tabular-nums">
                        {log.sleepHours}
                      </span>
                      <span className="ml-1 text-xs text-slate-400">h</span>
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="w-3 font-semibold tabular-nums">
                          {log.sleepQuality}
                        </span>

                        <div className="flex gap-0.5" aria-hidden="true">
                          {QUALITY_LEVELS.map((level) => (
                            <span
                              key={level}
                              className={`h-1.5 w-1.5 rounded-full ${
                                level <= log.sleepQuality
                                  ? 'bg-[var(--color-sleep)]'
                                  : 'bg-slate-200 dark:bg-white/10'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">
                      {formatClock(log.bedtime)}
                    </td>

                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setDeleting(log)}
                        aria-label={`Delete sleep entry for ${log.date}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:outline-none dark:hover:bg-red-400/10 dark:hover:text-red-400"
                      >
                        <Trash2 size={16} aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal open={formOpen} onClose={() => setFormOpen(false)} title="Log sleep">
        <SleepForm onSubmit={save} onCancel={() => setFormOpen(false)} />
      </Modal>

      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete sleep entry?"
        message={
          deleting
            ? `The entry for ${deleting.date} will be removed. Steps and water for that day stay.`
            : ''
        }
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setDeleting(null)}
      />
    </div>
  )
}