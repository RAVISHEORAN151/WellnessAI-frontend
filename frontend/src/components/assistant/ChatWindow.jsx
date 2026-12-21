import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { MessageCircle, RotateCcw, Trash2 } from 'lucide-react'
import Card from '../ui/Card'
import ConfirmDialog from '../ui/ConfirmDialog'
import ChatInput from './ChatInput'
import MessageBubble from './MessageBubble'
import TypingIndicator from './TypingIndicator'
import { clearChat } from '../../store/chatSlice'

export default function ChatWindow({ onSend, onRetry }) {
  const dispatch = useDispatch()
  const messages = useSelector((state) => state.chat.messages)
  const status = useSelector((state) => state.chat.status)
  const error = useSelector((state) => state.chat.error)
  const profileName = useSelector((state) => state.settings.profileName)

  const [confirmOpen, setConfirmOpen] = useState(false)
  const listRef = useRef(null)
  const loading = status === 'loading'

  useEffect(() => {
    const element = listRef.current
    if (!element) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    element.scrollTo({
      top: element.scrollHeight,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }, [messages, status])

  function handleClear() {
    dispatch(clearChat())
    setConfirmOpen(false)
  }

  return (
    <>
      <Card
        padded={false}
        className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-4 py-3.5 dark:border-white/10">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand dark:bg-accent/10 dark:text-accent">
              <MessageCircle size={17} aria-hidden="true" />
            </span>

            <div className="min-w-0">
              <h2 className="text-sm font-semibold">Wellness Assistant</h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Your personal health companion
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            disabled={messages.length === 0 || loading}
            className="flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-bad focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-white/5"
          >
            <Trash2 size={14} aria-hidden="true" />
            Clear
          </button>
        </div>

        {/* the scrollable message list: thin-scrollbar is the only change */}
        <div
          ref={listRef}
          role="log"
          aria-live="polite"
          aria-label="Chat messages"
          className="thin-scrollbar relative flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-4 py-4"
        >
          {messages.length === 0 ? (
            <div className="flex min-h-[160px] flex-1 flex-col items-center justify-center text-center">
              <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/10 text-brand dark:bg-accent/10 dark:text-accent">
                <MessageCircle size={22} aria-hidden="true" />
              </span>

              <h3 className="text-sm font-semibold">
                Hi {profileName || 'there'}!
              </h3>

              <p className="mt-1 max-w-xs text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Ask me about your sleep, steps, water or goals, or tap a
                suggestion below.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {messages.map((message) => (
                <MessageBubble
                  key={message.id}
                  role={message.role}
                  text={message.text}
                  time={message.createdAt}
                />
              ))}
            </div>
          )}

          {loading && <TypingIndicator />}

          {status === 'failed' && (
            <div
              role="alert"
              className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-bad/40 bg-bad/10 px-3 py-2.5 text-sm"
            >
              <span>{error ?? 'Something went wrong.'}</span>

              <button
                type="button"
                onClick={onRetry}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-bad px-3 py-1.5 text-xs font-medium text-white hover:bg-bad/90 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
              >
                <RotateCcw size={13} aria-hidden="true" />
                Retry
              </button>
            </div>
          )}
        </div>

        <div className="shrink-0 space-y-3 border-t border-slate-100 p-3 dark:border-white/10">
          <ChatInput onSend={onSend} disabled={loading} />

          <p className="text-center text-xs text-slate-500 dark:text-slate-400">
            Wellness tips, not medical advice.
          </p>
        </div>
      </Card>

      <ConfirmDialog
        open={confirmOpen}
        title="Clear conversation?"
        message="This deletes all messages in this chat."
        confirmLabel="Clear chat"
        onConfirm={handleClear}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  )
}