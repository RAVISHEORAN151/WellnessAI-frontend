import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Footprints } from 'lucide-react'
import Input from '../ui/Input'
import Button from '../ui/Button'
import { stepsSchema } from '../../utils/schemas'

export default function StepsForm({ current = 0, onSubmit, onCancel }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(stepsSchema),
    defaultValues: { steps: current ? String(current) : '' },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {Number(current) > 0 && (
        <div className="flex items-center gap-3 rounded-2xl border border-emerald-200/70 bg-emerald-50/70 p-3.5 dark:border-emerald-400/20 dark:bg-emerald-400/5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300">
            <Footprints size={17} aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs text-emerald-600/80 dark:text-emerald-300/80">
              Currently logged
            </p>
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
              {Number(current).toLocaleString('en-IN')} steps
            </p>
          </div>
        </div>
      )}

      <Input
        label="Steps today"
        type="number"
        inputMode="numeric"
        placeholder="8000"
        error={errors.steps?.message}
        {...register('steps')}
      />

      <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Save steps</Button>
      </div>
    </form>
  )
}