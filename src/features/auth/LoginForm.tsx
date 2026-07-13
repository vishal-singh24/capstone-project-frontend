import { zodResolver } from '@hookform/resolvers/zod'
import { LogIn } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { FormInput } from '@/components/forms'
import { Button } from '@/components/ui'
import { login } from './authSlice'
import { loginSchema, type LoginFormValues } from './schemas'

type LoginLocationState = {
  from?: {
    pathname?: string
  }
}

export function LoginForm() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { error, isLoading } = useAppSelector((state) => state.auth)
  const locationState = location.state as LoginLocationState | null
  const redirectTo = locationState?.from?.pathname ?? '/'
  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  async function handleLogin(values: LoginFormValues) {
    try {
      await dispatch(login(values)).unwrap()
      toast.success('Signed in successfully.')
      navigate(redirectTo, { replace: true })
    } catch {
      toast.error('Unable to sign in. Please check your credentials.')
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit(handleLogin)}>
      <FormInput
        autoComplete="email"
        error={errors.email}
        label="Email"
        registration={register('email')}
        type="email"
      />
      <FormInput
        autoComplete="current-password"
        error={errors.password}
        label="Password"
        registration={register('password')}
        type="password"
      />
      <Button className="w-full gap-2" type="submit">
        <LogIn aria-hidden="true" size={16} />
        {isLoading ? 'Signing in...' : 'Sign in'}
      </Button>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </form>
  )
}
