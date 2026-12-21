export const fieldClass = (hasError) =>
  `h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white/5 dark:text-slate-100 dark:placeholder:text-slate-500 dark:hover:border-white/20 dark:scheme-dark ${
    hasError
      ? 'border-bad focus-visible:border-bad focus-visible:ring-bad/15'
      : 'border-slate-300 focus-visible:border-accent focus-visible:ring-accent/15 dark:border-white/10'
  }`