export default function Card({ className = '', children }) {
  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white shadow-sm transition-colors dark:border-white/10 dark:bg-card-dark ${className}`}
    >
      {children}
    </div>
  )
}