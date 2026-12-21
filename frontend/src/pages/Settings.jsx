import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { RotateCcw } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import ProfileForm from '../components/settings/ProfileForm'
import TargetsForm from '../components/settings/TargetsForm'
import AccountSection from '../components/settings/AccountSection'
import useToast from '../hooks/useToast'
import { resetDemoData } from '../store/actions'

export default function Settings() {
  const dispatch = useDispatch()
  const { showToast } = useToast()
  const [confirmOpen, setConfirmOpen] = useState(false)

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

      <AccountSection />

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