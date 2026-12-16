import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ArrowRight, Sparkles } from 'lucide-react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import { fetchInsight } from '../../store/chatSlice'

export default function AssistantPreview() {
  const dispatch = useDispatch()
  const { text, status } = useSelector((state) => state.chat.insight)

  useEffect(() => {
    if (!text) dispatch(fetchInsight())
  }, [dispatch, text])

  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <div className="flex items-start gap-2.5 border-b border-slate-100 px-4 py-3.5 dark:border-white/10">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand dark:bg-accent/10 dark:text-accent">
          <Sparkles size={16} aria-hidden="true" />
        </span>

        <div>
          <h3 className="text-base font-semibold">AI wellness assistant</h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            A tip based on your recent week
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-center px-4 py-4">
        {status === 'loading' ? (
          <div className="space-y-2" aria-busy="true">
            <div className="h-4 animate-pulse rounded bg-slate-200 motion-reduce:animate-none dark:bg-white/10" />
            <div className="h-4 w-4/5 animate-pulse rounded bg-slate-200 motion-reduce:animate-none dark:bg-white/10" />
          </div>
        ) : status === 'failed' ? (
          <p role="alert" className="text-sm text-bad">
            Could not load a suggestion. Try again.
          </p>
        ) : (
          <p className="rounded-xl bg-slate-50 p-3 text-sm leading-relaxed text-slate-700 dark:bg-white/[0.03] dark:text-slate-300">
            {text || 'Tap “Get suggestion” for a tip based on your week.'}
          </p>
        )}
      </div>

     <div className="mt-auto flex items-center gap-3 border-t border-slate-100 px-4 py-3 dark:border-white/10">
        <Button
          type="button"
          onClick={() => dispatch(fetchInsight())}
          disabled={status === 'loading'}
        >
          Get suggestion
        </Button>

        <Link
          to="/assistant"
          className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline dark:text-accent"
        >
          Open
          <ArrowRight size={13} aria-hidden="true" />
        </Link>
      </div>
    </Card>
  )
}