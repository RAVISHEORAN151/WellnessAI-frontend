import { memo } from 'react'
import { Sparkles } from 'lucide-react'
import { formatTime } from '../../utils/dateUtils'

// turns **word** into bold text
const withBold = (line) =>
  line.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 ? <strong key={i} className="font-semibold text-brand dark:text-accent">{part}</strong> : part
  )

// shows numbered and bulleted lines as neat cards
function FormattedText({ text }) {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean)

  return (
    <div className="space-y-2.5 break-words leading-relaxed [overflow-wrap:anywhere]">
      {lines.map((line, i) => {
        const item = line.match(/^(\d+\.|[-*•])\s+(.*)$/)
        if (!item) return <p key={i}>{withBold(line.replace(/^#+\s*/, ''))}</p>

        const number = parseInt(item[1], 10)
        return (
          <div key={i} className="flex gap-2.5 rounded-xl bg-brand/5 p-3 dark:bg-white/5">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-white">
              {number || '•'}
            </span>
            <p className="min-w-0">{withBold(item[2])}</p>
          </div>
        )
      })}
    </div>
  )
}

const MessageBubble = memo(function MessageBubble({ role, text, time }) {
  const isUser = role === 'user'

  return (
    <div className={`flex gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand ring-1 ring-brand/10 dark:bg-accent/10 dark:text-accent dark:ring-accent/10">
          <Sparkles size={13} aria-hidden="true" />
        </span>
      )}

      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
          isUser
            ? 'rounded-br-sm bg-brand text-white shadow-sm'
            : 'rounded-bl-sm border border-slate-100 bg-white text-slate-900 shadow-sm dark:border-white/5 dark:bg-white/5 dark:text-slate-100'
        }`}
      >
        <span className="sr-only">{isUser ? 'You: ' : 'Assistant: '}</span>

        {isUser ? (
          <p className="whitespace-pre-line break-words leading-relaxed [overflow-wrap:anywhere]">
            {text}
          </p>
        ) : (
          <FormattedText text={text} />
        )}

        {time && (
          <span
            className={`mt-1.5 flex text-[10px] font-medium ${
              isUser
                ? 'justify-end text-white/70'
                : 'justify-start text-slate-400 dark:text-slate-500'
            }`}
          >
            {formatTime(time)}
          </span>
        )}
      </div>
    </div>
  )
})

export default MessageBubble