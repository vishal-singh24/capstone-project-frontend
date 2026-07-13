import type { SortingState } from '@tanstack/react-table'
import { useCallback, useEffect, useMemo } from 'react'

import { useAppDispatch, useAppSelector } from '@/app/hooks'

import {
  fetchEmployees,
  setEmployeeFilters,
  setEmployeeLimit,
  setEmployeePage,
  setEmployeeSorting,
} from './employeeSlice'
import type { EmployeeListParams, EmployeeStatus } from './employee.types'

export function useEmployees() {
  const dispatch = useAppDispatch()
  const state = useAppSelector((rootState) => rootState.employees)
  const { department, limit, page, search, sortBy, sortOrder, status } = state

  const params: EmployeeListParams = useMemo(
    () => ({
      department,
      limit,
      page,
      search,
      sortBy,
      sortOrder,
      status,
    }),
    [department, limit, page, search, sortBy, sortOrder, status],
  )

  useEffect(() => {
    void dispatch(fetchEmployees(params))
  }, [dispatch, params])

  const sorting: SortingState = useMemo(
    () => (sortBy ? [{ id: sortBy, desc: sortOrder === 'desc' }] : []),
    [sortBy, sortOrder],
  )

  const updateSearch = useCallback(
    (value: string) => dispatch(setEmployeeFilters({ search: value })),
    [dispatch],
  )
  const updateStatus = useCallback(
    (value: EmployeeStatus | 'all') => dispatch(setEmployeeFilters({ status: value })),
    [dispatch],
  )
  const updateDepartment = useCallback(
    (value: string) => dispatch(setEmployeeFilters({ department: value })),
    [dispatch],
  )
  const updatePage = useCallback((value: number) => dispatch(setEmployeePage(value)), [dispatch])
  const updateLimit = useCallback((value: number) => dispatch(setEmployeeLimit(value)), [dispatch])
  const updateSorting = useCallback(
    (nextSorting: SortingState) => {
      const nextSort = nextSorting[0]

      if (!nextSort) {
        dispatch(setEmployeeSorting({ sortBy: 'firstName', sortOrder: 'asc' }))
        return
      }

      dispatch(
        setEmployeeSorting({
          sortBy: nextSort.id,
          sortOrder: nextSort.desc ? 'desc' : 'asc',
        }),
      )
    },
    [dispatch],
  )

  return {
    ...state,
    sorting,
    updateDepartment,
    updateLimit,
    updatePage,
    updateSearch,
    updateSorting,
    updateStatus,
  }
}
