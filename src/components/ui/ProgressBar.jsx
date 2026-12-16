export default function ProgressBar({ value, max = 100, color = 'accent' }) {
  const pct = max ? Math.min(100, Math.round((value / max) * 100)) : 0

  return (
    <div
      className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10"
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full shadow-[0_0_8px_var(--bar-color)] transition-[width] duration-500 ease-out motion-reduce:transition-none"
        style={{
          width: `${pct}%`,
          backgroundColor: `var(--color-${color})`,
          '--bar-color': `color-mix(in srgb, var(--color-${color}) 60%, transparent)`,
        }}
      />
    </div>
  )
}