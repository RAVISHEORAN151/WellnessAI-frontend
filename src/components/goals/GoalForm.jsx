import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Target } from 'lucide-react'
import Input from '../ui/Input'
import Select from '../ui/Select'
import Button from '../ui/Button'
import { goalSchema } from '../../utils/schemas'
import {
  GOAL_METRICS,
  GOAL_METRIC_BY_KEY,
  goalTitle,
} from '../../utils/constants'
import { selectTargets } from '../../store/selectors'

const METRIC_OPTIONS = GOAL_METRICS.map((item) => ({
  value: item.key,
  label: item.label,
}))

export default function GoalForm({ initial = null, onSubmit, onCancel }) {
  const targets = useSelector(selectTargets)
  const firstMetric = initial?.metric ?? 'steps'
  const firstTarget = initial?.target ?? targets[firstMetric]

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(goalSchema),
    defaultValues: {
      metric: firstMetric,
      target: String(firstTarget),
      title: initial?.title ?? goalTitle(firstMetric, firstTarget),
    },
  })

  const [autoTitle, setAutoTitle] = useState(
    !initial || initial.title === goalTitle(initial.metric, initial.target)
  )
  const [autoTarget, setAutoTarget] = useState(!initial)

  const metric = watch('metric')
  const target = watch('target')
  const title = watch('title')

  const selectedMetric = GOAL_METRIC_BY_KEY[metric] ?? GOAL_METRICS[0]
  const color = `var(--color-${selectedMetric.color})`
  const targetValue = Number(target)

  useEffect(() => {
    if (autoTarget) setValue('target', String(targets[metric]))
  }, [metric, autoTarget, targets, setValue])

  useEffect(() => {
    if (!autoTitle) return
    const value = Number(target)
    if (value > 0) setValue('title', goalTitle(metric, value))
  }, [metric, target, autoTitle, setValue])

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div
        className="flex items-center gap-3 rounded-xl border p-3"
        style={{
          borderColor: `color-mix(in srgb, ${color} 18%, transparent)`,
          backgroundColor: `color-mix(in srgb, ${color} 7%, transparent)`,
        }}
      >
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
          style={{
            backgroundColor: `color-mix(in srgb, ${color} 14%, transparent)`,
            color,
          }}
        >
          <Target size={17} aria-hidden="true" />
        </span>

        <div className="min-w-0">
          <p
            className="text-[11px] font-semibold uppercase tracking-wide"
            style={{ color }}
          >
            Goal Preview
          </p>
          <p className="truncate text-sm font-semibold dark:text-slate-400">
            {title || 'Your goal title'}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {targetValue > 0
              ? `${targetValue.toLocaleString('en-IN')} ${selectedMetric.unit}`
              : 'Set a target to continue'}
          </p>
        </div>
      </div>

      <Select
        label="Metric"
        options={METRIC_OPTIONS}
        error={errors.metric?.message}
        {...register('metric')}
      />

      <Input
        label={`Target (${GOAL_METRIC_BY_KEY[metric]?.unit ?? ''})`}
        type="number"
        step="any"
        inputMode="decimal"
        error={errors.target?.message}
        {...register('target', { onChange: () => setAutoTarget(false) })}
      />

      <Input
        label="Title (filled in for you, you can edit it)"
        type="text"
        error={errors.title?.message}
        {...register('title', { onChange: () => setAutoTitle(false) })}
      />

      <div className="flex justify-end gap-3 pt-2">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {initial ? 'Save changes' : 'Add goal'}
        </Button>
      </div>
    </form>
  )
}