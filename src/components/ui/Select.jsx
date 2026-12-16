import { forwardRef, useEffect, useId, useRef, useState } from 'react'
import { fieldClass } from './fieldClass'

const Select = forwardRef(function Select(
  {
    label,
    options,
    error,
    hideLabel = false,
    className = '',
    id,
    value,
    defaultValue,
    onChange,
    name,
    disabled,
    ...props
  },
  ref
) {
  const autoId = useId()
  const selectId = id ?? autoId
  const errorId = `${selectId}-error`
  const listId = `${selectId}-list`

  const items = options.map((option) =>
    typeof option === 'string'
      ? { value: option, label: option }
      : option
  )

  const [inner, setInner] = useState(defaultValue ?? items[0]?.value)
  const current = value !== undefined ? value : inner

  const selectedIndex = Math.max(
    0,
    items.findIndex((item) => String(item.value) === String(current))
  )

  const selected = items[selectedIndex]

  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(selectedIndex)
  const wrapRef = useRef(null)

  useEffect(() => {
    if (!open) return

    const handler = (event) => {
      if (!wrapRef.current?.contains(event.target)) setOpen(false)
    }

    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  function openList() {
    setActive(selectedIndex)
    setOpen(true)
  }

  function choose(item) {
    if (value === undefined) setInner(item.value)
    onChange?.({ target: { name, value: item.value } })
    setOpen(false)
  }

  function handleKeyDown(event) {
    if (disabled) return

    if (event.key === 'Escape') {
      setOpen(false)
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      open
        ? setActive((index) => Math.min(index + 1, items.length - 1))
        : openList()
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      open
        ? setActive((index) => Math.max(index - 1, 0))
        : openList()
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      open ? choose(items[active]) : openList()
    }
  }

  return (
    <div className={className}>
      <label
        htmlFor={selectId}
        className={
          hideLabel
            ? 'sr-only'
            : 'mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300'
        }
      >
        {label}
      </label>

      <div ref={wrapRef} className="relative">
        <input type="hidden" name={name} value={selected?.value ?? ''} />

        <button
          type="button"
          id={selectId}
          ref={ref}
          disabled={disabled}
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errorId : undefined}
          onClick={() => (open ? setOpen(false) : openList())}
          onKeyDown={handleKeyDown}
          className={`${fieldClass(Boolean(error))} flex w-full items-center justify-between gap-2 text-left disabled:cursor-not-allowed disabled:opacity-60`}
          {...props}
        >
          <span className="truncate">{selected?.label}</span>

          <svg
            className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
              open ? 'rotate-180' : ''
            }`}
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z" />
          </svg>
        </button>

        {open && (
          <ul
            id={listId}
            role="listbox"
            className="absolute left-0 right-0 z-20 mt-1.5 max-h-60 overflow-auto rounded-xl border border-brand/30 bg-white py-1 shadow-xl ring-1 ring-black/5 dark:bg-card-dark dark:ring-white/10"
          >
            {items.map((item, index) => (
              <li
                key={item.value}
                role="option"
                aria-selected={index === selectedIndex}
                onMouseEnter={() => setActive(index)}
                onClick={() => choose(item)}
                className={`mx-1 cursor-pointer rounded-lg px-3 py-2 text-sm transition-colors ${
                  index === active
                    ? 'bg-brand text-white'
                    : 'text-slate-600 dark:text-slate-300'
                } ${
                  index === selectedIndex && index !== active
                    ? 'font-semibold'
                    : ''
                }`}
              >
                {item.label}
              </li>
            ))}
          </ul>
        )}
      </div>

      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-bad">
          {error}
        </p>
      )}
    </div>
  )
})

export default Select