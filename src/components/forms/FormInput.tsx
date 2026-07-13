import type { InputHTMLAttributes } from 'react'
import type { FieldError, UseFormRegisterReturn } from 'react-hook-form'

import { Input } from '@/components/ui'

type FormInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: FieldError
  registration: UseFormRegisterReturn
}

export function FormInput({ label, error, registration, id, ...props }: FormInputProps) {
  const inputId = id ?? registration.name

  return (
    <label className="block text-sm font-medium text-slate-700" htmlFor={inputId}>
      {label}
      <Input id={inputId} className="mt-1" error={error?.message} {...registration} {...props} />
    </label>
  )
}
