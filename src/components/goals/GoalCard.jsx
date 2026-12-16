import { memo } from 'react'
import {
  CircleAlert,
  CircleCheck,
  Droplets,
  Dumbbell,
  Flame,
  Footprints,
  Moon,
  Pencil,
  Scale,
  Target,
  Trash2,
  TrendingUp,
} from 'lucide-react'

import Button from '../ui/Button'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import ProgressBar from '../ui/ProgressBar'
import { GOAL_METRIC_BY_KEY, GOAL_STATUS } from '../../utils/constants'

const STATUS_STYLE = {
  [GOAL_STATUS.COMPLETED]: {
    tone: 'ok',
    Icon: CircleCheck,
  },
  [GOAL_STATUS.IN_PROGRESS]: {
    tone: 'brand',
    Icon: TrendingUp,
  },
  [GOAL_STATUS.NEEDS_ATTENTION]: {
    tone: 'warn',
    Icon: CircleAlert,
  },
}

const METRIC_ICONS = {
  steps: Footprints,
  water: Droplets,
  waterGlasses: Droplets,
  sleep: Moon,
  sleepHours: Moon,
  calories: Flame,
  weight: Scale,
  exercise: Dumbbell,
  exerciseMin: Dumbbell,
}

function getMetricIcon(metric = '') {
  const exactMatch = METRIC_ICONS[metric]
  if (exactMatch) return exactMatch

  const key = String(metric).toLowerCase()

  if (key.includes('step') || key.includes('walk')) return Footprints
  if (key.includes('water') || key.includes('hydrat')) return Droplets
  if (key.includes('sleep') || key.includes('rest')) return Moon
  if (key.includes('calorie') || key.includes('food')) return Flame
  if (key.includes('weight') || key.includes('mass')) return Scale
  if (
    key.includes('exercise') ||
    key.includes('workout') ||
    key.includes('active')
  ) {
    return Dumbbell
  }

  return Target
}

const fmt = (value) => Number(value).toLocaleString('en-IN')

const GoalCard = memo(function GoalCard({
  goal,
  onEdit,
  onDelete,
}) {
  const metric = GOAL_METRIC_BY_KEY[goal.metric]
  const { tone, Icon } = STATUS_STYLE[goal.status]
  const MetricIcon = getMetricIcon(goal.metric)

  return (
    <Card className="group overflow-hidden rounded-2xl p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-slate-200 dark:border-white/10"
            style={{
              backgroundColor: `color-mix(in srgb, var(--color-${metric.color}) 8%, transparent)`,
              color: `var(--color-${metric.color})`,
            }}
          >
            <MetricIcon size={18} aria-hidden="true" />
          </span>

          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold text-slate-900 dark:text-white">
              {goal.title}
            </h3>

            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {metric.label}
            </p>
          </div>
        </div>

        <div className="shrink-0 text-right">
          <p
            className="text-3xl font-bold leading-none tabular-nums"
            style={{
              color: `var(--color-${metric.color})`,
            }}
          >
            {goal.pct}%
          </p>

          <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
            completed
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-slate-50 p-3 dark:bg-white/5">
        <div className="mb-2 flex items-center justify-between gap-3 text-xs">
          <span className="font-medium text-slate-500 dark:text-slate-400">
            Progress
          </span>

          <span className="font-semibold text-slate-700 dark:text-slate-300">
            {fmt(goal.value)} / {fmt(goal.target)} {metric.unit}
          </span>
        </div>

        <ProgressBar
          value={goal.pct}
          max={100}
          color={metric.color}
        />
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-white/10">
        <Badge tone={tone}>
          <Icon size={14} aria-hidden="true" />
          {goal.status}
        </Badge>

        <div className="flex items-center gap-1 rounded-xl bg-slate-50 p-1 dark:bg-white/5">
          <Button
            variant="icon"
            onClick={() => onEdit(goal)}
            aria-label={`Edit ${goal.title}`}
          >
            <Pencil size={16} aria-hidden="true" />
          </Button>

          <Button
            variant="iconDanger"
            onClick={() => onDelete(goal)}
            aria-label={`Delete ${goal.title}`}
          >
            <Trash2 size={16} aria-hidden="true" />
          </Button>
        </div>
      </div>
    </Card>
  )
})

export default GoalCard