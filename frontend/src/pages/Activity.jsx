import { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'
import Tabs from '../components/ui/Tabs'
import Modal from '../components/ui/Modal'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import EmptyState from '../components/ui/EmptyState'
import ActivitySummary from '../components/activity/ActivitySummary'
import StepsBarChart from '../components/activity/StepsBarChart'
import WorkoutTypeBars from '../components/activity/WorkoutTypeBars'
import WorkoutTable from '../components/activity/WorkoutTable'
import WorkoutModal from '../components/activity/WorkoutModal.jsx'
import StepsForm from '../components/activity/StepsForm'
import useDebounce from '../hooks/useDebounce'
import useToast from '../hooks/useToast'
import { deleteWorkout } from '../store/workoutsSlice'
import { setSteps } from '../store/logsSlice'
import { selectAllLogs, selectAllWorkouts, selectTargets } from '../store/selectors'
import { formatShortDate, lastNDays, todayISO } from '../utils/dateUtils'
import { WORKOUT_TYPES } from '../utils/constants'
import ErrorBoundary from '../components/ui/ErrorBoundary.jsx'

const RANGES = [
  { value: 7, label: '7 days' },
  { value: 30, label: '30 days' },
]
const TYPE_OPTIONS = [{ value: 'all', label: 'All types' }, ...WORKOUT_TYPES]


export default function Activity() {
  const dispatch = useDispatch()
  const { showToast } = useToast()
  const logs = useSelector(selectAllLogs)
  const workouts = useSelector(selectAllWorkouts)
  const stepsTarget = useSelector(selectTargets).steps

  const [range, setRange] = useState(7)
  const [typeFilter, setTypeFilter] = useState('all')
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 300)

  const [stepsOpen, setStepsOpen] = useState(false)
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)

  const days = useMemo(() => lastNDays(range), [range])

  const stepsData = useMemo(() => {
    const byDate = new Map(logs.map((l) => [l.date, l.steps]))
    return days.map((date) => ({ date, label: formatShortDate(date), steps: byDate.get(date) ?? 0 }))
  }, [logs, days])

  const inRange = useMemo(() => {
    const dayset = new Set(days)
    return workouts.filter((w) => dayset.has(w.date) && (typeFilter === 'all' || w.type === typeFilter))
  }, [workouts, days, typeFilter])

  const summary = useMemo(
    () => ({
      totalSteps: stepsData.reduce((sum, d) => sum + d.steps, 0),
      workoutCount: inRange.length,
      activeMinutes: inRange.reduce((sum, w) => sum + w.minutes, 0),
    }),
    [stepsData, inRange]
  )

  const byType = useMemo(() => {
    const totals = {}
    inRange.forEach((w) => {
      totals[w.type] = (totals[w.type] ?? 0) + w.minutes
    })
    return Object.entries(totals)
      .map(([type, minutes]) => ({ type, minutes }))
      .sort((a, b) => b.minutes - a.minutes)
  }, [inRange])

  const rows = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase()
    return inRange
      .filter((w) => !q || w.type.toLowerCase().includes(q))
      .sort((a, b) => b.date.localeCompare(a.date))
  }, [inRange, debouncedSearch])

  const todaySteps = logs.find((l) => l.date === todayISO())?.steps ?? 0

  const openNew = () => {
    setEditing(null)
    setFormOpen(true)
  }
  const closeForm = () => {
    setFormOpen(false)
    setEditing(null)
  }

  const saveSteps = (values) => {
    dispatch(setSteps({ date: todayISO(), steps: values.steps }))
    showToast('Steps saved')
    setStepsOpen(false)
  }

  const confirmDelete = () => {
    dispatch(deleteWorkout(deleting.id))
    showToast('Workout deleted')
    setDeleting(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <Tabs label="Date range" tabs={RANGES} value={range} onChange={setRange} />
          <Select
            label="Workout type"
            hideLabel
            options={TYPE_OPTIONS}
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="w-40"
          />
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-lg" onClick={() => setStepsOpen(true)}>
            Log steps
          </Button>
          <Button onClick={openNew} className="rounded-lg" >Log workout</Button>
        </div>
      </div>

      <ActivitySummary {...summary} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="min-w-0 h-full lg:col-span-2 [&>*]:h-full">
          <StepsBarChart data={stepsData} target={stepsTarget} />
        </div>

        <div className="min-w-0 h-full [&>*]:h-full">
          <ErrorBoundary>
            <WorkoutTypeBars data={byType} />
          </ErrorBoundary>
        </div>
      </div>

      <Card>
        <div className="m-4 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-semibold">Workout history</h3>
          <Input
            label="Search workouts by type"
            hideLabel
            type="search"
            placeholder="Search by type..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-56"
          />
        </div>

        {workouts.length === 0 ? (
          <EmptyState
            title="No workouts yet"
            text="Log a workout to see your history here."
            actionLabel="Log your first workout"
            onAction={openNew}
          />
        ) : rows.length === 0 ? (
          <EmptyState title="No matching workouts" text="Try another range, type or search." />
        ) : (
          <WorkoutTable
            rows={rows}
            onEdit={(w) => {
              setEditing(w)
              setFormOpen(true)
            }}
            onDelete={setDeleting}
          />
        )}
      </Card>

      <WorkoutModal open={formOpen} workout={editing} onClose={closeForm} />

      <Modal open={stepsOpen} onClose={() => setStepsOpen(false)} title="Log steps">
        <StepsForm current={todaySteps} onSubmit={saveSteps} onCancel={() => setStepsOpen(false)} />
      </Modal>

      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete workout?"
        message={deleting ? `${deleting.type}, ${deleting.minutes} min on ${deleting.date} will be removed.` : ''}
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setDeleting(null)}
      />
    </div>
  )
}