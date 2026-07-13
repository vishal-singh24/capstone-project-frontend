import { useCallback } from 'react'
import { toast } from 'react-toastify'

import { useAppDispatch, useAppSelector } from '@/app/hooks'

import { createEmployee, updateEmployee } from './employeeSlice'
import type { EmployeeFormValues } from './employee.types'

export function useEmployeeActions() {
  const dispatch = useAppDispatch()
  const isSaving = useAppSelector((state) => state.employees.isSaving)

  const create = useCallback(
    async (values: EmployeeFormValues) => {
      try {
        const employee = await dispatch(createEmployee(values)).unwrap()
        toast.success('Employee created successfully.')
        return employee
      } catch {
        toast.error('Unable to create employee.')
        throw new Error('Unable to create employee.')
      }
    },
    [dispatch],
  )

  const update = useCallback(
    async (id: string, values: EmployeeFormValues) => {
      try {
        const employee = await dispatch(updateEmployee({ id, values })).unwrap()
        toast.success('Employee updated successfully.')
        return employee
      } catch {
        toast.error('Unable to update employee.')
        throw new Error('Unable to update employee.')
      }
    },
    [dispatch],
  )

  return {
    create,
    isSaving,
    update,
  }
}
