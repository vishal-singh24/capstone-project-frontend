export type EmployeeStatus = 'active' | 'inactive' | 'on_leave'

export type Employee = {
  id: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  department: string
  designation: string
  status: EmployeeStatus
  joiningDate: string
}

export type EmployeeListParams = {
  page: number
  limit: number
  search?: string
  status?: EmployeeStatus | 'all'
  department?: string
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export type EmployeeListResponse = {
  data: Employee[]
  total: number
  page: number
  limit: number
}

export type EmployeeFormValues = {
  firstName: string
  lastName: string
  email: string
  phone?: string
  department: string
  designation: string
  status: EmployeeStatus
  joiningDate: string
}
