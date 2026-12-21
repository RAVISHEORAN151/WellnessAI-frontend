import { useCallback, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Plus } from 'lucide-react'
import Button from '../components/ui/Button'
import Tabs from '../components/ui/Tabs'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import EmptyState from '../components/ui/EmptyState'
import GoalCard from '../components/goals/GoalCard'
import GoalFilterTabs from '../components/goals/GoalFilterTabs'
import GoalModal from '../components/goals/GoalModal'
import StreakCalendar from '../components/goals/StreakCalendar'
import useToast from '../hooks/useToast'
import { deleteGoal } from '../store/goalsSlice'
import { selectGoalsWithProgress } from '../store/selectors'
import { GOAL_METRIC_BY_KEY } from '../utils/constants'

export default function Goals() {
  const dispatch = useDispatch()
  const { showToast } = useToast()
  const goals = useSelector(selectGoalsWithProgress)

  const [filter, setFilter] = useState('all')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const [streakMetric, setStreakMetric] = useState(null)

  // derived lists: recalculated only when goals or the filter change
  const counts = useMemo(() => {
    const c = { all: goals.length }
    goals.forEach((g) => {
      c[g.status] = (c[g.status] ?? 0) + 1
    })
    return c
  }, [goals])

  const visible = useMemo(
    () => (filter === 'all' ? goals : goals.filter((g) => g.status === filter)),
    [goals, filter]
  )

  const metrics = useMemo(() => [...new Set(goals.map((g) => g.metric))], [goals])
  const activeMetric = metrics.includes(streakMetric) ? streakMetric : metrics[0]

  const openNew = () => {
    setEditing(null)
    setFormOpen(true)
  }
  const closeForm = () => {
    setFormOpen(false)
    setEditing(null)
  }

  // stable references, so memo(GoalCard) can actually skip re-renders
  const handleEdit = useCallback((goal) => {
    setEditing(goal)
    setFormOpen(true)
  }, [])
  const handleDelete = useCallback((goal) => setDeleting(goal), [])

  const confirmDelete = () => {
    dispatch(deleteGoal(deleting.id))
    showToast('Goal deleted')
    setDeleting(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
    </div>

      <div className="flex justify-between gap-2">
         <GoalFilterTabs value={filter} onChange={setFilter} counts={counts} />
       <Button
        onClick={openNew}
        className="inline-flex items-center gap-2.5 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand/90 active:scale-[0.98]"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/15">
          <Plus size={16} aria-hidden="true" />
        </span>

        New goal
      </Button>

      </div>
      {goals.length === 0 ? (
        <EmptyState
          title="No goals yet"
          text="Set a goal and watch your progress update as you log."
          actionLabel="Create your first goal"
          onAction={openNew}
        />
      ) : visible.length === 0 ? (
        <EmptyState title="No goals in this filter" text="Pick another tab to see your other goals." />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
          {visible.map((g) => (
            <GoalCard key={g.id} goal={g} onEdit={handleEdit} onDelete={handleDelete} />
          ))}
        </div>
      )}

      {activeMetric && (
        <div className="space-y-3">
          {metrics.length > 1 && (
            <div className="max-w-full overflow-x-auto">
              <Tabs
                label="Streak metric"
                tabs={metrics.map((k) => ({ value: k, label: GOAL_METRIC_BY_KEY[k].label }))}
                value={activeMetric}
                onChange={setStreakMetric}
              />
            </div>
          )}
          <StreakCalendar metric={activeMetric} />
        </div>
      )}

      <GoalModal open={formOpen} goal={editing} onClose={closeForm} />

      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete goal?"
        message={deleting ? `"${deleting.title}" will be removed. Your logged data stays.` : ''}
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setDeleting(null)}
      />
    </div>
  )
}