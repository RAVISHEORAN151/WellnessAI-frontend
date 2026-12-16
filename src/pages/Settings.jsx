import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Moon, RotateCcw } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import ProfileForm from '../components/settings/ProfileForm'
import TargetsForm from '../components/settings/TargetsForm'
import useToast from '../hooks/useToast'
import { useTheme } from '../context/ThemeContext'
import { resetDemoData } from '../store/actions'

export default function Settings() {
  const dispatch = useDispatch()
  const { showToast } = useToast()
  const { theme, toggle } = useTheme()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const dark = theme === 'dark'

  function confirmReset() {
    dispatch(resetDemoData())
    setConfirmOpen(false)
    showToast('Demo data restored', 'success')
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-3">
          <ProfileForm />

          <Card padded={false} className="overflow-hidden">
            <div className="flex items-start gap-2.5 border-b border-slate-100 px-4 py-3.5 dark:border-white/10">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sleep/10 text-sleep">
                <Moon size={16} aria-hidden="true" />
              </span>

              <div>
                <h3 className="text-base font-semibold">Appearance</h3>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Choose how the dashboard looks
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 px-4 py-4">
              <div>
                <p id="theme-label" className="text-sm font-medium">
                  Dark mode
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Easier on the eyes at night
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={dark}
                aria-labelledby="theme-label"
                onClick={toggle}
                className={`relative h-6 w-11 shrink-0 rounded-full transition motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none ${
                  dark ? 'bg-brand' : 'bg-slate-300'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition motion-reduce:transition-none ${
                    dark ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </Card>

          <Card padded={false} className="overflow-hidden">
            <div className="flex items-start gap-2.5 border-b border-slate-100 px-4 py-3.5 dark:border-white/10">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-bad/10 text-bad">
                <RotateCcw size={16} aria-hidden="true" />
              </span>

              <div>
                <h3 className="text-base font-semibold">Demo data</h3>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Restore the sample dashboard
                </p>
              </div>
            </div>

            <div className="space-y-4 px-4 py-4">
              <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                Restore the sample logs, workouts, meals, goals and targets. Your
                own entries will be removed.
              </p>

              <Button
                type="button"
                onClick={() => setConfirmOpen(true)}
                className="bg-bad text-white shadow-sm hover:bg-bad/90"
              >
                Reset demo data
              </Button>
            </div>
          </Card>
        </div>

        <div className="min-w-0">
          <TargetsForm />
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Reset demo data?"
        message="This replaces everything you logged with the sample data. It cannot be undone."
        confirmLabel="Reset"
        onConfirm={confirmReset}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  )
}