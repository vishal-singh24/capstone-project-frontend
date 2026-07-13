import { useEffect } from 'react'

import { useAppDispatch, useAppSelector } from '@/app/hooks'

import { clearSelectedEmployee, fetchEmployeeById } from './employeeSlice'

export function useEmployeeDetails(employeeId?: string) {
  const dispatch = useAppDispatch()
  const state = useAppSelector((rootState) => rootState.employees)

  useEffect(() => {
    if (employeeId) {
      void dispatch(fetchEmployeeById(employeeId))
    }

    return () => {
      dispatch(clearSelectedEmployee())
    }
  }, [dispatch, employeeId])

  return state
}
