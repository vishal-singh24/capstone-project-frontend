import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'

import * as employeeService from './employee.service'
import type {
  Employee,
  EmployeeFormValues,
  EmployeeListParams,
  EmployeeListResponse,
  EmployeeStatus,
} from './employee.types'

type EmployeeState = {
  employees: Employee[]
  selectedEmployee: Employee | null
  total: number
  page: number
  limit: number
  search: string
  status: EmployeeStatus | 'all'
  department: string
  sortBy: string
  sortOrder: 'asc' | 'desc'
  isLoading: boolean
  isSaving: boolean
  error: string | null
}

const initialState: EmployeeState = {
  employees: [],
  selectedEmployee: null,
  total: 0,
  page: 1,
  limit: 10,
  search: '',
  status: 'all',
  department: '',
  sortBy: 'firstName',
  sortOrder: 'asc',
  isLoading: false,
  isSaving: false,
  error: null,
}

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'Something went wrong.'
}

export const fetchEmployees = createAsyncThunk(
  'employees/fetchEmployees',
  async (params: EmployeeListParams, { rejectWithValue }) => {
    try {
      return await employeeService.getEmployees(params)
    } catch (error) {
      return rejectWithValue(getErrorMessage(error))
    }
  },
)

export const fetchEmployeeById = createAsyncThunk(
  'employees/fetchEmployeeById',
  async (id: string, { rejectWithValue }) => {
    try {
      return await employeeService.getEmployeeById(id)
    } catch (error) {
      return rejectWithValue(getErrorMessage(error))
    }
  },
)

export const createEmployee = createAsyncThunk(
  'employees/createEmployee',
  async (values: EmployeeFormValues, { rejectWithValue }) => {
    try {
      return await employeeService.createEmployee(values)
    } catch (error) {
      return rejectWithValue(getErrorMessage(error))
    }
  },
)

export const updateEmployee = createAsyncThunk(
  'employees/updateEmployee',
  async ({ id, values }: { id: string; values: EmployeeFormValues }, { rejectWithValue }) => {
    try {
      return await employeeService.updateEmployee(id, values)
    } catch (error) {
      return rejectWithValue(getErrorMessage(error))
    }
  },
)

const employeeSlice = createSlice({
  name: 'employees',
  initialState,
  reducers: {
    setEmployeeFilters: (
      state,
      action: PayloadAction<Partial<Pick<EmployeeState, 'department' | 'search' | 'status'>>>,
    ) => {
      Object.assign(state, action.payload)
      state.page = 1
    },
    setEmployeePage: (state, action: PayloadAction<number>) => {
      state.page = action.payload
    },
    setEmployeeLimit: (state, action: PayloadAction<number>) => {
      state.limit = action.payload
      state.page = 1
    },
    setEmployeeSorting: (
      state,
      action: PayloadAction<{ sortBy: string; sortOrder: 'asc' | 'desc' }>,
    ) => {
      state.sortBy = action.payload.sortBy
      state.sortOrder = action.payload.sortOrder
      state.page = 1
    },
    clearSelectedEmployee: (state) => {
      state.selectedEmployee = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchEmployees.fulfilled, (state, action: PayloadAction<EmployeeListResponse>) => {
        state.employees = action.payload.data
        state.total = action.payload.total
        state.page = action.payload.page
        state.limit = action.payload.limit
        state.isLoading = false
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.isLoading = false
        state.error = String(action.payload ?? 'Unable to load employees.')
      })
      .addCase(fetchEmployeeById.pending, (state) => {
        state.isLoading = true
        state.error = null
        state.selectedEmployee = null
      })
      .addCase(fetchEmployeeById.fulfilled, (state, action) => {
        state.selectedEmployee = action.payload
        state.isLoading = false
      })
      .addCase(fetchEmployeeById.rejected, (state, action) => {
        state.isLoading = false
        state.error = String(action.payload ?? 'Unable to load employee.')
      })
      .addCase(createEmployee.pending, (state) => {
        state.isSaving = true
        state.error = null
      })
      .addCase(createEmployee.fulfilled, (state, action) => {
        state.employees.unshift(action.payload)
        state.total += 1
        state.isSaving = false
      })
      .addCase(createEmployee.rejected, (state, action) => {
        state.isSaving = false
        state.error = String(action.payload ?? 'Unable to create employee.')
      })
      .addCase(updateEmployee.pending, (state) => {
        state.isSaving = true
        state.error = null
      })
      .addCase(updateEmployee.fulfilled, (state, action) => {
        state.employees = state.employees.map((employee) =>
          employee.id === action.payload.id ? action.payload : employee,
        )
        state.selectedEmployee = action.payload
        state.isSaving = false
      })
      .addCase(updateEmployee.rejected, (state, action) => {
        state.isSaving = false
        state.error = String(action.payload ?? 'Unable to update employee.')
      })
  },
})

export const {
  clearSelectedEmployee,
  setEmployeeFilters,
  setEmployeeLimit,
  setEmployeePage,
  setEmployeeSorting,
} = employeeSlice.actions
export default employeeSlice.reducer
