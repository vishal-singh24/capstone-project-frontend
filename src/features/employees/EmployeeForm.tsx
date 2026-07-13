import { zodResolver } from '@hookform/resolvers/zod'
import { Save } from 'lucide-react'
import { useForm } from 'react-hook-form'

import { FormInput } from '@/components/forms'
import { Button, Select } from '@/components/ui'

import { employeeSchema } from './employee.schema'
import type { Employee, EmployeeFormValues } from './employee.types'

type EmployeeFormProps = {
  employee?: Employee | null
  isSaving?: boolean
  onSubmit: (values: EmployeeFormValues) => void
}

const defaultValues: EmployeeFormValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  department: '',
  designation: '',
  status: 'active',
  joiningDate: '',
}

export function EmployeeForm({ employee, isSaving = false, onSubmit }: EmployeeFormProps) {
  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<EmployeeFormValues>({
    resolver: zodResolver(employeeSchema),
    defaultValues: employee
      ? {
          firstName: employee.firstName,
          lastName: employee.lastName,
          email: employee.email,
          phone: employee.phone ?? '',
          department: employee.department,
          designation: employee.designation,
          status: employee.status,
          joiningDate: employee.joiningDate,
        }
      : defaultValues,
  })

  return (
    <form
      className="grid gap-5 rounded-md border border-slate-200 bg-white p-5 md:grid-cols-2"
      onSubmit={handleSubmit(onSubmit)}
    >
      <FormInput error={errors.firstName} label="First name" registration={register('firstName')} />
      <FormInput error={errors.lastName} label="Last name" registration={register('lastName')} />
      <FormInput error={errors.email} label="Email" registration={register('email')} type="email" />
      <FormInput error={errors.phone} label="Phone" registration={register('phone')} type="tel" />
      <FormInput
        error={errors.department}
        label="Department"
        registration={register('department')}
      />
      <FormInput
        error={errors.designation}
        label="Designation"
        registration={register('designation')}
      />
      <label className="block text-sm font-medium text-slate-700" htmlFor="status">
        Status
        <Select className="mt-1" error={errors.status?.message} id="status" {...register('status')}>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="on_leave">On leave</option>
        </Select>
      </label>
      <FormInput
        error={errors.joiningDate}
        label="Joining date"
        registration={register('joiningDate')}
        type="date"
      />
      <div className="md:col-span-2">
        <Button className="gap-2" disabled={isSaving} type="submit">
          <Save aria-hidden="true" size={16} />
          {isSaving ? 'Saving...' : 'Save employee'}
        </Button>
      </div>
    </form>
  )
}
