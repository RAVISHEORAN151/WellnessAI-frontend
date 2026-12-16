import Card from '../ui/Card'
import ProgressBar from '../ui/ProgressBar'
import { MACROS } from '../../utils/constants'

export default function MacroBars({ macros }) {
  return (
    <Card className="flex flex-col">
      <div className="m-4">
        <h3 className="text-base font-semibold">Macros</h3>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
          Daily protein, carbs, and fat
        </p>
      </div>

      <ul className="flex flex-1 flex-col justify-evenly gap-5 px-4 pb-4">
        {MACROS.map((item) => {
          const value = macros[item.key]
          const pct = item.goal
            ? Math.min(100, Math.round((value / item.goal) * 100))
            : 0

          return (
            <li key={item.key}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: `var(--color-${item.color})` }}
                  />
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                    {item.label}
                  </span>
                </div>

                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300">
                  {value} / {item.goal} g
                </span>
              </div>

              <ProgressBar
                value={value}
                max={item.goal}
                color={item.color}
              />

              <p className="mt-1 text-right text-[11px] text-slate-400 dark:text-slate-500">
                {pct}%
              </p>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}