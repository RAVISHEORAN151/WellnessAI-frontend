import { useEffect, useId, useRef, useState } from 'react'
import { Send } from 'lucide-react'
import Button from '../ui/Button'

export default function ChatInput({ onSend, disabled }) {
  const id = useId()
  const [text, setText] = useState('')
  const inputRef = useRef(null)
  const wasDisabled = useRef(false)

  useEffect(() => {
    if (wasDisabled.current && !disabled) inputRef.current?.focus()
    wasDisabled.current = disabled
  }, [disabled])

  function submit() {
    const trimmed = text.trim()
    if (!trimmed || disabled) return

    onSend(trimmed)
    setText('')
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      submit()
    }
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        submit()
      }}
      className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-white p-2 transition-shadow focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20 dark:border-white/10 dark:bg-white/5"
    >
      <label htmlFor={id} className="sr-only">
        Message
      </label>

      <textarea
        id={id}
        ref={inputRef}
        rows={2}
        maxLength={500}
        value={text}
        disabled={disabled}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask about sleep, steps, goals..."
        className="max-h-28 min-h-[44px] flex-1 resize-none bg-transparent px-2 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 disabled:opacity-60 dark:text-slate-100 dark:placeholder:text-slate-500"
      />

      <Button
        type="submit"
        disabled={disabled || !text.trim()}
        className="flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl px-3.5 shadow-sm sm:px-4"
      >
        <Send size={15} aria-hidden="true" />
        <span className="hidden sm:inline">Send</span>
      </Button>
    </form>
  )
}