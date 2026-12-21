import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate, useLocation, Link } from 'react-router-dom'
import { HeartPulse, ShieldCheck } from 'lucide-react'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import { login } from '../store/authSlice'
import { loadData } from '../store/sync'
import { api } from '../services/api'

const schema = z.object({
  email: z.string().trim().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export default function Login() {
  const dispatch = useDispatch()
  const isAuth = useSelector((state) => state.auth.isAuthenticated)
  const location = useLocation()
  const from = location.state?.from?.pathname ?? '/'

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) })

  const onSubmit = async (values) => {
    try {
      const user = await api('/auth/login', { method: 'POST', body: values })
      dispatch(login(user))
      await loadData(dispatch)
    } catch (error) {
      setError('root', { message: error.message })
    }
  }

  if (isAuth) return <Navigate to={from} replace />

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
              Welcome back
            </h1>
            <p className="mt-1 max-w-xs text-sm text-slate-500 dark:text-slate-400">
              Sign in to continue tracking your health and goals.
            </p>
          </div>

          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
          >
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
              autoComplete="current-password"
              placeholder="At least 6 characters"
              error={errors.password?.message}
              {...register('password')}
            />

            {errors.root && (
              <p role="alert" className="text-center text-sm text-red-500">
                {errors.root.message}
              </p>
            )}

            <Button type="submit" className="w-full flex justify-center items-center">
              <ShieldCheck size={16} aria-hidden="true" />
              Sign in
            </Button>
          </form>

                  <div className="mt-5 text-center">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="font-semibold text-brand hover:underline"
            >
              Create one
            </Link>
          </p>
        </div>
        </div>
      </Card>
    </main>
  )
}