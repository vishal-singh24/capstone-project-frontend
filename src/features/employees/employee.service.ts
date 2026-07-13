import { employeeApi } from '@/api'

import type {
  Employee,
  EmployeeFormValues,
  EmployeeListParams,
  EmployeeListResponse,
} from './employee.types'

type EmployeeListApiResponse =
  | Employee[]
  | {
      data?: Employee[]
      employees?: Employee[]
      total?: number
      page?: number
      limit?: number
      meta?: {
        total?: number
        page?: number
        limit?: number
      }
    }

function normalizeEmployeeList(
  response: EmployeeListApiResponse,
  params: EmployeeListParams,
): EmployeeListResponse {
  if (Array.isArray(response)) {
    return {
      data: response,
      total: response.length,
      page: params.page,
      limit: params.limit,
    }
  }

  const data = response.data ?? response.employees ?? []

  return {
    data,
    total: response.total ?? response.meta?.total ?? data.length,
    page: response.page ?? response.meta?.page ?? params.page,
    limit: response.limit ?? response.meta?.limit ?? params.limit,
  }
}

export async function getEmployees(params: EmployeeListParams): Promise<EmployeeListResponse> {
  const queryParams = {
    page: params.page,
    limit: params.limit,
    search: params.search || undefined,
    status: params.status && params.status !== 'all' ? params.status : undefined,
    department: params.department || undefined,
    sortBy: params.sortBy || undefined,
    sortOrder: params.sortOrder || undefined,
  }

  const { data } = await employeeApi.get<EmployeeListApiResponse>('/employees', {
    params: queryParams,
  })

  return normalizeEmployeeList(data, params)
}

export async function getEmployeeById(id: string): Promise<Employee> {
  const { data } = await employeeApi.get<Employee | { data: Employee }>(`/employees/${id}`)

  return 'data' in data ? data.data : data
}

export async function createEmployee(values: EmployeeFormValues): Promise<Employee> {
  const { data } = await employeeApi.post<Employee | { data: Employee }>('/employees', values)

  return 'data' in data ? data.data : data
}

export async function updateEmployee(id: string, values: EmployeeFormValues): Promise<Employee> {
  const { data } = await employeeApi.put<Employee | { data: Employee }>(`/employees/${id}`, values)

  return 'data' in data ? data.data : data
}
