import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'
import Button from '../components/ui/Button'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand/10 text-brand dark:bg-accent/10 dark:text-accent">
        <Compass size={30} aria-hidden="true" />
      </span>

      <p className="mt-5 text-s font-bold uppercase tracking-[0.1em] text-brand dark:text-accent">
        404
      </p>

      <h1 className="mt-2 text-2xl font-bold tracking-tight">
        Page not found
      </h1>

      <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        That page does not exist. Let&apos;s get you back to your dashboard.
      </p>

      <Button onClick={() => navigate('/')} className="mt-6 flex justify-center items-center gap-1">
        <ArrowLeft size={16} aria-hidden="true" />
        Go to dashboard
      </Button>
    </main>
  )
}