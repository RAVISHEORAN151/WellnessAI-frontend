import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Input from '../ui/Input'
import Select from '../ui/Select'
import Button from '../ui/Button'
import { workoutSchema } from '../../utils/schemas'
import { WORKOUT_TYPES } from '../../utils/constants'
import { todayISO } from '../../utils/dateUtils'

export default function WorkoutForm({ initial = null, onSubmit, onCancel }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(workoutSchema),
    defaultValues: initial
      ? {
          type: initial.type,
          minutes: String(initial.minutes),
          date: initial.date,
          notes: initial.notes ?? '',
        }
      : {
          type: 'Walk',
          minutes: '',
          date: todayISO(),
          notes: '',
        },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <Select
        label="Type"
        options={WORKOUT_TYPES}
        error={errors.type?.message}
        {...register('type')}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Minutes"
          type="number"
          inputMode="numeric"
          placeholder="30"
          error={errors.minutes?.message}
          {...register('minutes')}
        />

        <Input
          label="Date"
          type="date"
          max={todayISO()}
          error={errors.date?.message}
          {...register('date')}
        />
      </div>

      <Input
        label="Notes (optional)"
        type="text"
        placeholder="How did it feel?"
        error={errors.notes?.message}
        {...register('notes')}
      />

      <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {initial ? 'Save changes' : 'Add workout'}
        </Button>
      </div>
    </form>
  )
}