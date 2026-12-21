import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useDispatch, useSelector } from 'react-redux'
import { Target } from 'lucide-react'
import Card from '../ui/Card'
import Input from '../ui/Input'
import Button from '../ui/Button'
import useToast from '../../hooks/useToast'
import { updateTargets } from '../../store/settingsSlice'

const schema = z.object({
  steps: z.coerce
    .number()
    .int('Whole number')
    .min(1000, 'At least 1,000')
    .max(100000, 'At most 100,000'),
  sleepHours: z.coerce
    .number()
    .min(1, 'At least 1 hour')
    .max(24, 'At most 24 hours'),
  waterGlasses: z.coerce
    .number()
    .int('Whole number')
    .min(1, 'At least 1')
    .max(20, 'At most 20'),
  calories: z.coerce
    .number()
    .int('Whole number')
    .min(500, 'At least 500')
    .max(10000, 'At most 10,000'),
  exerciseMin: z.coerce
    .number()
    .int('Whole number')
    .min(1, 'At least 1 minute')
    .max(600, 'At most 600'),
})

const FIELDS = [
  { name: 'steps', label: 'Steps', step: 100 },
  { name: 'sleepHours', label: 'Sleep (hours)', step: 0.5 },
  { name: 'waterGlasses', label: 'Water (glasses)', step: 1 },
  { name: 'calories', label: 'Calories (kcal)', step: 50 },
  { name: 'exerciseMin', label: 'Exercise (minutes)', step: 5 },
]

export default function TargetsForm() {
  const dispatch = useDispatch()
  const { showToast } = useToast()
  const targets = useSelector((state) => state.settings.targets)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: targets,
  })

  useEffect(() => {
    reset(targets)
  }, [targets, reset])

  function onSubmit(values) {
    dispatch(updateTargets(values))
    showToast('Targets saved', 'success')
  }

  return (
    <Card padded={false} className="flex h-full min-h-0 flex-col overflow-hidden">
      <div className="flex items-start gap-2.5 border-b border-slate-100 px-4 py-3.5 dark:border-white/10">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-calories/10 text-calories">
          <Target size={16} aria-hidden="true" />
        </span>

        <div>
          <h3 className="text-base font-semibold">Daily targets</h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            The numbers your dashboard tracks against
          </p>
        </div>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="flex min-h-0 flex-1 flex-col"
      >
        <div className="grid gap-4 px-4 py-4 sm:grid-cols-1">
          {FIELDS.map((field) => (
            <Input
              key={field.name}
              label={field.label}
              type="number"
              step={field.step}
              error={errors[field.name]?.message}
              {...register(field.name)}
            />
          ))}
        </div>

        <div className="mt-auto flex justify-end border-t border-slate-100 px-4 py-3.5 dark:border-white/10">
          <Button type="submit" disabled={!isDirty}>
            Save targets
          </Button>
        </div>
      </form>
    </Card>
  )
}