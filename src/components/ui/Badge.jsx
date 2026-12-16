const TONES = {
  ok: 'bg-ok/15 text-green-800 dark:bg-ok/25 dark:text-green-300',
  brand: 'bg-brand/15 text-brand dark:bg-accent/20 dark:text-accent',
  warn: 'bg-warn/20 text-amber-800 dark:bg-warn/25 dark:text-amber-300',
  neutral: 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200',
}

export default function Badge({ tone = 'neutral', className = '', children }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${TONES[tone]} ${className}`}>
      {children}
    </span>
  )
}