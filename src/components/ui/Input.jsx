import { forwardRef, useId } from 'react'
import { fieldClass } from './fieldClass'

const Input = forwardRef(function Input(
  { label, error, hideLabel = false, className = '', id, ...props },
  ref
) {
  const autoId = useId()
  const inputId = id ?? autoId
  const errorId = `${inputId}-error`

  return (
    <div className={className}>
      <label
        htmlFor={inputId}
        className={
          hideLabel
            ? 'sr-only'
            : 'mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300'
        }
      >
        {label}
      </label>

      <input
        id={inputId}
        ref={ref}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : undefined}
        className={fieldClass(Boolean(error))}
        {...props}
      />

      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-bad">
          {error}
        </p>
      )}
    </div>
  )
})

export default Input