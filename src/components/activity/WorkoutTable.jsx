import { Dumbbell, Pencil, Trash2 } from 'lucide-react'
import { formatShortDate } from '../../utils/dateUtils'
import Button from '../ui/Button'

export default function WorkoutTable({ rows, onEdit, onDelete }) {
  return (
    <div className="m-4 overflow-x-auto">
      <table className="w-full min-w-[520px] text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200/80 text-xs uppercase tracking-wide text-slate-500 dark:border-white/10 dark:text-slate-400">
            <th className="py-3 pr-3 font-medium">Date</th>
            <th className="py-3 pr-3 font-medium">Type</th>
            <th className="py-3 pr-3 font-medium">Minutes</th>
            <th className="py-3 pr-3 font-medium">Calories</th>
            <th className="py-3 text-right font-medium">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100 dark:divide-white/10">
          {rows.map((w) => (
            <tr
              key={w.id}
              className="group transition-colors hover:bg-slate-50/80 dark:hover:bg-white/[0.03]"
            >
              <td className="whitespace-nowrap py-3 pr-3 text-slate-500 dark:text-slate-400">
                {formatShortDate(w.date)}
              </td>

              <td className="py-3 pr-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300">
                    <Dumbbell size={14} aria-hidden="true" />
                  </span>
                  <span className="font-medium text-slate-800 dark:text-slate-100">
                    {w.type}
                  </span>
                </div>
              </td>

              <td className="py-3 pr-3">
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300">
                  {w.minutes} min
                </span>
              </td>

              <td className="py-3 pr-3">
                <span className="rounded-full bg-orange-50 px-2 py-0.5 text-xs font-semibold text-orange-600 dark:bg-orange-400/10 dark:text-orange-300">
                  {w.calories} kcal
                </span>
              </td>

              <td className="py-3 text-right">
                <div className="flex items-center justify-end gap-1">
                <Button
                  variant="icon"
                  onClick={() => onEdit(w)}
                  aria-label={`Edit ${w.type} on ${w.date}`}
                >
                  <Pencil size={15} aria-hidden="true" />
                </Button>   

                 <Button
                  variant="iconDanger"
                  onClick={() => onDelete(w)}
                  aria-label={`Delete ${w.type} on ${w.date}`}
                >
                  <Trash2 size={15} aria-hidden="true" />
                </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}