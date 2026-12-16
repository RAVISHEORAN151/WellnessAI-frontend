export default function Tabs({ tabs, value, onChange, label }) {
  return (
    <div role="tablist" aria-label={label} className="inline-flex rounded-lg bg-slate-100 p-1 dark:bg-white/10">
      {tabs.map((t) => {
        const active = t.value === value
        return (
          <button
            key={t.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(t.value)}
            className={`h-8 rounded-md px-3 text-sm font-medium transition motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none ${
              active
                ? 'bg-white text-brand shadow-sm dark:bg-card-dark dark:text-accent'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            {t.label}
          </button>
        )
      })}
    </div>
  )
}