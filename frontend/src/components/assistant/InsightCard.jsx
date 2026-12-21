import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Lightbulb } from 'lucide-react'
import Card from '../ui/Card'
import { fetchInsight } from '../../store/chatSlice'

export default function InsightCard() {
  const dispatch = useDispatch()
  const { text, status, error } = useSelector((state) => state.chat.insight)

  useEffect(() => {
    if (!text) dispatch(fetchInsight())
  }, [dispatch, text])

  const sentences = text ? text.split('. ').filter(Boolean) : []

  return (
    <Card
      padded={false}
      className="flex h-full min-h-0 flex-col overflow-hidden"
    >
      <div className="flex shrink-0 items-center gap-2.5 border-b border-slate-100 px-4 py-3 dark:border-white/10">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-warn/10 text-warn">
          <Lightbulb size={16} aria-hidden="true" />
        </span>

        <div className="min-w-0">
          <h3 className="text-sm font-semibold">Insight</h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            What your week is showing
          </p>
        </div>

        <button
          type="button"
          onClick={() => dispatch(fetchInsight(true))}
          disabled={status === 'loading'}
          className="ml-auto text-xs font-semibold text-brand hover:underline disabled:opacity-50"
        >
          Refresh
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3">
       <div className="space-y-2.5 text-sm leading-relaxed">
        {status === 'loading' && <p className="text-slate-500">Loading insight…</p>}
        {status === 'failed' && <p role="alert" className="text-bad">{error}</p>}
        {status !== 'loading' && !text && status !== 'failed' && (
          <p className="text-slate-500">No insight yet.</p>
        )}
        {sentences.map((line, index) => (
          <div key={`${index}-${line}`} className="flex gap-2.5">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-warn" aria-hidden="true" />
            <p>{line}</p>
          </div>
        ))}
      </div>
      </div>
    </Card>
  )
}