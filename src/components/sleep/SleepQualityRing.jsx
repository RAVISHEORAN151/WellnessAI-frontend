import Card from '../ui/Card'
import ProgressRing from '../ui/ProgressRing'

export default function SleepQualityRing({ score, size = 200, strokeW = 25 }) {
  const label =
    score >= 80
      ? 'Excellent'
      : score >= 60
        ? 'Good'
        : score >= 40
          ? 'Fair'
          : 'Needs work'

  const tone =
    score >= 80
      ? 'text-emerald-600 dark:text-emerald-300'
      : score >= 60
        ? 'text-sky-600 dark:text-sky-300'
        : score >= 40
          ? 'text-amber-600 dark:text-amber-300'
          : 'text-red-600 dark:text-red-300'

  return (
    <Card className="relative flex min-h-[20rem] flex-col items-center overflow-hidden p-0">
      <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[var(--color-sleep)] opacity-10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 -left-12 h-32 w-32 rounded-full bg-[var(--color-sleep)] opacity-5 blur-3xl" />

      <div className="relative flex w-full items-start justify-between gap-3 px-4 pt-4">
        <div>
          <h3 className="text-base font-semibold">Sleep quality</h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Based on your recent sleep
          </p>
        </div>

        <span
          className={`rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold dark:bg-white/5 ${tone}`}
        >
          {label}
        </span>
      </div>

      <div className="relative mt-3 flex flex-1 items-center justify-center">
        <ProgressRing
          value={score}
          size={size}
          strokeWidth={strokeW}
          color="var(--color-sleep)"
          ariaLabel={`Sleep quality ${score} out of 100`}
        >
          <span className="text-5xl font-bold tracking-tight">{score}</span>
          <span className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">
            quality score
          </span>
        </ProgressRing>
      </div>

      <div className="relative w-full border-t border-slate-100 px-4 py-3 dark:border-white/10">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-500 dark:text-slate-400">
            Good sleep starts at 70
          </span>
          <span className={`font-semibold ${tone}`}>
            {score >= 70 ? 'On track' : 'Keep improving'}
          </span>
        </div>
      </div>
    </Card>
  )
}