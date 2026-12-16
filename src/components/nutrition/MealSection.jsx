import { memo } from 'react'
import { Plus, Trash2, Utensils } from 'lucide-react'
import Card from '../ui/Card'

const MealSection = memo(function MealSection({
  type,
  items,
  total,
  onAdd,
  onDelete,
}) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-3.5 dark:border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-400/10 dark:text-amber-300">
            <Utensils size={15} aria-hidden="true" />
          </span>

          <h3 className="text-base font-semibold">{type}</h3>
        </div>

        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:bg-white/5 dark:text-slate-300">
          {total} kcal
        </span>
      </div>

      {items.length === 0 ? (
        <p className="px-4 py-4 text-sm text-slate-500 dark:text-slate-400">
          Nothing logged yet.
        </p>
      ) : (
        <ul className="divide-y divide-slate-100 dark:divide-white/10">
          {items.map((meal) => (
            <li
              key={meal.id}
              className="group flex items-center justify-between gap-3 px-4 py-3 text-sm transition-colors hover:bg-slate-50/80 dark:hover:bg-white/[0.03]"
            >
              <span className="min-w-0 truncate font-medium text-slate-700 dark:text-slate-200">
                {meal.name}
              </span>

              <span className="flex shrink-0 items-center gap-2">
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300">
                  {meal.calories} kcal
                </span>

                <button
                  type="button"
                  onClick={() => onDelete(meal.id)}
                  aria-label={`Delete ${meal.name}`}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-400/10 dark:hover:text-red-400"
                >
                  <Trash2 size={15} aria-hidden="true" />
                </button>
              </span>
            </li>
          ))}
        </ul>
      )}

      <div className="px-4 py-3">
        <button
          type="button"
          onClick={() => onAdd(type)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-slate-300 px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:border-emerald-400 hover:bg-emerald-50/60 hover:text-emerald-700 dark:border-white/15 dark:text-slate-300 dark:hover:border-emerald-400/40 dark:hover:bg-emerald-400/5 dark:hover:text-emerald-300"
        >
          <Plus size={15} aria-hidden="true" />
          Add meal
        </button>
      </div>
    </Card>
  )
})

export default MealSection