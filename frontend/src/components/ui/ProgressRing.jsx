export default function ProgressRing({
  value = 0,
  size = 200,
  strokeWidth = 25,
  color = 'currentColor',
  trackClassName = 'stroke-slate-200/80 dark:stroke-white/10',
  ariaLabel,
  className = '',
  children,
}) {
  const pct = Math.max(0, Math.min(100, Number(value) || 0))
  const r = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * r
  const filled = (pct / 100) * circumference

  return (
    <div
      className={`relative ${className}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label={ariaLabel ?? `${Math.round(pct)} percent`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          className={trackClassName}
        />

        {pct > 0 && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            stroke={color}
            strokeOpacity={0.95}
            strokeDasharray={`${filled} ${circumference}`}
            className="transition-[stroke-dasharray] duration-700 ease-out motion-reduce:transition-none"
          />
        )}
      </svg>

      {children && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {children}
        </div>
      )}
    </div>
  )
}