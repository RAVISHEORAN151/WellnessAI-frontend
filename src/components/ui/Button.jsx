const VARIANTS = {
  primary: 'bg-brand text-white hover:bg-brand/90',
  outline:
    'border border-slate-300 hover:bg-slate-100 dark:border-white/20 dark:hover:bg-white/10 dark:text-slate-300',
  danger: 'bg-bad text-white hover:bg-bad/90',
  ghost:
    'hover:bg-slate-100 dark:hover:bg-white/10',

  icon:
    'h-8 w-8 p-0 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-slate-200',

  iconDanger:
    'h-8 w-8 p-0 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-600 dark:text-slate-400 dark:hover:bg-red-400/10 dark:hover:text-red-400',
}

export default function Button({
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}) {
  const isIcon = variant === 'icon' || variant === 'iconDanger'

  return (
    <button
      type={type}
      className={`
        ${isIcon ? '' : 'h-10 px-4 text-sm font-medium'}
        rounded-lg transition
        motion-reduce:transition-none
        focus-visible:ring-2
        focus-visible:ring-accent
        focus-visible:outline-none
        ${VARIANTS[variant]}
        ${className}
      `}
      {...props}
    />
  )
}