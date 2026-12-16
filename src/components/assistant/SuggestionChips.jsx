import { Sparkles } from 'lucide-react'
import { ASSISTANT_SUGGESTIONS } from '../../utils/constants'

export default function SuggestionChips({ onPick, disabled }) {
  return (
    <div>
      <div className="mb-2 flex items-center gap-1.5">
        <span className="flex h-5 w-5 items-center justify-center rounded-md bg-brand/10 text-brand dark:bg-accent/10 dark:text-accent">
          <Sparkles size={11} aria-hidden="true" />
        </span>

        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Try asking
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {ASSISTANT_SUGGESTIONS.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            disabled={disabled}
            onClick={() => onPick(suggestion)}
            className="group flex min-h-9 items-center gap-2 rounded-full border border-slate-200 bg-slate-50/70 px-3.5 text-xs font-medium text-slate-600 transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent/5 hover:text-brand hover:shadow-sm focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-accent/40 dark:hover:bg-accent/10 dark:hover:text-accent"
          >
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300 transition-colors group-hover:bg-accent dark:bg-slate-600"
              aria-hidden="true"
            />
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  )
}