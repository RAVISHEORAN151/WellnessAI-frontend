import { useState } from 'react'
import Card from '../ui/Card'
import Input from '../ui/Input'
import Button from '../ui/Button'
import ConfirmDialog from '../ui/ConfirmDialog'
import { api } from '../../services/api'

export default function AccountSection() {
  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [deletePassword, setDeletePassword] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [deleteError, setDeleteError] = useState('')
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [busy, setBusy] = useState(false)

  // send the request, then reload the Login page so no old data stays on screen
  async function send(path, method, body, showError) {
    setBusy(true)
    showError('')
    try {
      await api(path, { method, body })
      window.location.assign('/login')
    } catch (error) {
      showError(error.message)
      setBusy(false)
    }
  }

  function changePassword(event) {
    event.preventDefault()
    if (newPassword.length < 8) return setPasswordError('New password needs at least 8 characters')
    if (newPassword.length > 72) return setPasswordError('New password can have at most 72 characters')
    if (newPassword !== confirmPassword) return setPasswordError('New passwords do not match')
    send('/auth/password', 'PATCH', { oldPassword, newPassword }, setPasswordError)
  }

  function deleteAccount() {
    setConfirmOpen(false)
    send('/users/me', 'DELETE', { password: deletePassword }, setDeleteError)
  }

  return (
    <div className="mt-8 mb-6 grid items-start gap-6 lg:grid-cols-2">
      <Card>
        <form onSubmit={changePassword} className="space-y-4 p-6">
          <div>
            <h3 className="text-base font-semibold">Change password</h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              You will sign in again with the new password.
            </p>
          </div>

          <Input label="Current password" type="password" autoComplete="current-password"
            value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} />
          <Input label="New password" type="password" autoComplete="new-password"
            value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
          <Input label="Confirm new password" type="password" autoComplete="new-password"
            value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />

          {passwordError && <p role="alert" className="text-sm text-bad">{passwordError}</p>}

          <Button type="submit" disabled={busy || !oldPassword}>Change password</Button>
        </form>
      </Card>

      <Card>
        <div className="space-y-4 p-6">
          <div>
            <h3 className="text-base font-semibold text-bad">Delete account</h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Permanently removes your account and all your data.
            </p>
          </div>

          <Input label="Enter your password" type="password" autoComplete="current-password"
            value={deletePassword} onChange={(e) => setDeletePassword(e.target.value)} />

          {deleteError && <p role="alert" className="text-sm text-bad">{deleteError}</p>}

          <Button variant="danger" disabled={busy || !deletePassword} onClick={() => setConfirmOpen(true)}>
            Delete account
          </Button>
        </div>
      </Card>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete account?"
        message="Your account, logs, meals, workouts, goals and chats will be deleted. This cannot be undone."
        confirmLabel="Delete"
        onConfirm={deleteAccount}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  )
}