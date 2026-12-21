
import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useDispatch, useSelector } from 'react-redux'
import { Camera, Trash2, UserRound } from 'lucide-react'
import Card from '../ui/Card'
import Input from '../ui/Input'
import Button from '../ui/Button'
import useToast from '../../hooks/useToast'
import { updateProfile, updateRole } from '../../store/settingsSlice'

const MAX_SIZE = 1024 * 1024 // 1 MB

const schema = z.object({
  profileName: z
    .string()
    .trim()
    .min(1, 'Enter your name')
    .max(40, 'Keep it under 40 characters'),
  role: z.string().trim().max(40, 'Keep it under 40 characters'),
})

export default function ProfileForm() {
  const dispatch = useDispatch()
  const { showToast } = useToast()

  const profileName = useSelector((state) => state.settings.profileName)
  const role = useSelector((state) => state.settings.role ?? '')
  const savedAvatar = useSelector((state) => state.settings.avatar ?? '')

  const [pendingAvatar, setPendingAvatar] = useState(null)
  const avatar = pendingAvatar ?? savedAvatar

  const fileRef = useRef(null)

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { profileName, role },
  })

  useEffect(() => {
    reset({ profileName, role })
  }, [profileName, role, reset])

  // Watch both fields for immediate Sidebar updates.
  const currentRole = watch('role')
  const currentProfileName = watch('profileName')

  useEffect(() => {
    dispatch(updateRole(currentRole ?? ''))
  }, [currentRole, dispatch])

  useEffect(() => {
    dispatch(
      updateProfile({
        profileName: currentProfileName ?? '',
      })
    )
  }, [currentProfileName, dispatch])

  function handleFile(event) {
    const file = event.target.files?.[0]
    event.target.value = ''

    if (!file) return

    if (!file.type.startsWith('image/')) {
      showToast('Please choose an image file', 'error')
      return
    }

    if (file.size > MAX_SIZE) {
      showToast('Image must be under 1 MB', 'error')
      return
    }

    const reader = new FileReader()
    reader.onload = () => setPendingAvatar(reader.result)
    reader.readAsDataURL(file)
  }

  function onSubmit(values) {
    dispatch(updateProfile({ ...values, avatar }))
    dispatch(updateRole(values.role))
    setPendingAvatar(null)
    showToast('Profile saved', 'success')
  }

  const changed = isDirty || avatar !== savedAvatar

  return (
    <Card padded={false} className="flex-1 overflow-hidden">
      <div className="flex items-start gap-2.5 border-b border-slate-100 px-4 py-3.5 dark:border-white/10">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand dark:bg-accent/10 dark:text-accent">
          <UserRound size={16} aria-hidden="true" />
        </span>

        <div>
          <h3 className="text-base font-semibold">Profile</h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            How you appear across the app
          </p>
        </div>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5 px-4 py-4"
      >
        <div className="flex items-center gap-4">
          <div className="relative">
            {avatar ? (
              <img
                src={avatar}
                alt="Your profile"
                className="h-20 w-20 rounded-2xl object-cover ring-2 ring-brand/20 dark:ring-accent/30"
              />
            ) : (
              <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-accent text-2xl font-bold text-white">
                {(profileName || '?').charAt(0).toUpperCase()}
              </span>
            )}

            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              aria-label="Upload profile photo"
              className="absolute -bottom-1.5 -right-1.5 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-brand text-white shadow-sm transition hover:bg-brand/90 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none dark:border-card-dark"
            >
              <Camera size={14} aria-hidden="true" />
            </button>

            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="sr-only"
              tabIndex={-1}
            />
          </div>

          <div className="min-w-0">
            <p className="text-sm font-medium">Profile photo</p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              JPG or PNG, up to 1 MB.
            </p>

            {avatar && (
              <button
                type="button"
                onClick={() => setPendingAvatar('')}
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-bad"
              >
                <Trash2 size={13} aria-hidden="true" />
                Remove photo
              </button>
            )}
          </div>
        </div>

        <Input
          label="Display name"
          autoComplete="name"
          error={errors.profileName?.message}
          {...register('profileName')}
        />

        <Input
          label="Role"
          placeholder="For example: Student"
          error={errors.role?.message}
          {...register('role')}
        />

        <div className="flex justify-end">
          <Button type="submit" disabled={!changed}>
            Save profile
          </Button>
        </div>
      </form>
    </Card>
  )
}
