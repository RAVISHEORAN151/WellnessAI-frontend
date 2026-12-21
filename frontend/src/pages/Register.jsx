import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useSelector } from 'react-redux'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { HeartPulse, ShieldCheck } from 'lucide-react'

import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import { api } from '../services/api'

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must contain at least 2 characters')
    .max(60, 'Name cannot exceed 60 characters'),

  email: z
    .string()
    .trim()
    .email('Enter a valid email address'),

  password: z
    .string()
    .min(8, 'Password must contain at least 8 characters')
    .max(72, 'Password cannot exceed 72 characters'),

  confirmPassword: z
    .string()
    .min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

export default function Register() {
  const navigate = useNavigate()
  const isAuth = useSelector((state) => state.auth.isAuthenticated)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (values) => {
    try {
      await api('/auth/register', {
        method: 'POST',
        body: {
          name: values.name,
          email: values.email,
          password: values.password,
        },
      })

      navigate('/login', {
        state: { registered: true },
      })
    } catch (error) {
      setError('root', {
        message: error.message || 'Registration failed. Please try again.',
      })
    }
  }

  // a signed-in user does not need this page
  if (isAuth) return <Navigate to="/" replace />

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-page p-6 dark:bg-page-dark">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand/5 via-transparent to-accent/10"
        aria-hidden="true"
      />

      <Card className="relative w-full max-w-md overflow-hidden">
        <div className="p-6 sm:p-8">
          <div className="mb-6 flex flex-col items-center text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-accent text-white shadow-sm">
              <HeartPulse size={23} aria-hidden="true" />
            </span>

            <h1 className="mt-4 text-2xl font-bold tracking-tight">
              Create your account
            </h1>

            <p className="mt-1 max-w-xs text-sm text-slate-500 dark:text-slate-400">
              Start your journey towards a healthier lifestyle.
            </p>
          </div>

          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
          >
            <Input
              label="Full Name"
              type="text"
              autoComplete="name"
              placeholder="Enter your name"
              error={errors.name?.message}
              {...register('name')}
            />

            <Input
              label="Email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              error={errors.email?.message}
              {...register('email')}
            />

            <Input
              label="Password"
              type="password"
              autoComplete="new-password"
              placeholder="At least 8 characters"
              error={errors.password?.message}
              {...register('password')}
            />

            <Input
              label="Confirm Password"
              type="password"
              autoComplete="new-password"
              placeholder="Re-enter your password"
              error={errors.confirmPassword?.message}
              {...register('confirmPassword')}
            />

            {errors.root?.message && (
              <p role="alert" className="text-center text-sm text-red-500">
                {errors.root.message}
              </p>
            )}

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex justify-center items-center"
            >
              <ShieldCheck size={16} aria-hidden="true" />
              {isSubmitting ? 'Creating account...' : 'Create account'}
            </Button>
          </form>

          <div className="mt-5 rounded-xl bg-slate-50 p-3 text-center dark:bg-white/[0.03]">
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Your personal health journey starts here.
            </p>
          </div>

          <div className="mt-5 text-center">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-semibold text-brand hover:underline"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </Card>
    </main>
  )
}