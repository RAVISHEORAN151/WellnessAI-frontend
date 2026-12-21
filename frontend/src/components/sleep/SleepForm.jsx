import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Moon } from 'lucide-react'
import Input from '../ui/Input'
import Select from '../ui/Select'
import Button from '../ui/Button'
import { sleepSchema } from '../../utils/schemas'
import { todayISO } from '../../utils/dateUtils'

const QUALITY = [
  { value: '1', label: '1 - Poor' },
  { value: '2', label: '2 - Fair' },
  { value: '3', label: '3 - Okay' },
  { value: '4', label: '4 - Good' },
  { value: '5', label: '5 - Excellent' },
]

export default function SleepForm({ onSubmit, onCancel }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(sleepSchema),
    defaultValues: {
      date: todayISO(),
      sleepHours: '',
      sleepQuality: '4',
      bedtime: '23:00',
    },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="flex items-start gap-3 rounded-2xl border border-indigo-200/60 bg-indigo-50/60 p-3.5 dark:border-indigo-400/20 dark:bg-indigo-400/5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-300">
          <Moon size={17} aria-hidden="true" />
        </span>
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          One entry per date. Saving the same date again replaces the existing
          sleep record.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Date"
          type="date"
          max={todayISO()}
          error={errors.date?.message}
          {...register('date')}
        />

        <Input
          label="Hours slept"
          type="number"
          step="0.5"
          inputMode="decimal"
          placeholder="7.5"
          error={errors.sleepHours?.message}
          {...register('sleepHours')}
        />

        <Select
          label="Quality"
          options={QUALITY}
          error={errors.sleepQuality?.message}
          {...register('sleepQuality')}
        />

        <Input
          label="Bedtime"
          type="time"
          error={errors.bedtime?.message}
          {...register('bedtime')}
        />
      </div>

      <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Save sleep</Button>
      </div>
    </form>
  )
}