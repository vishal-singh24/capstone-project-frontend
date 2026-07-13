import { salaryApi } from '@/api'

import type { Salary, SalaryFormValues, SalaryListParams, SalaryListResponse } from './salary.types'

type SalaryApiResponse = Salary | { data: Salary }
type SalaryListApiResponse =
  | Salary[]
  | {
      data?: Salary[]
      salaries?: Salary[]
      total?: number
      page?: number
      limit?: number
      meta?: {
        total?: number
        page?: number
        limit?: number
      }
    }

function unwrapSalary(response: SalaryApiResponse): Salary {
  return 'data' in response ? response.data : response
}

function normalizeSalaryList(
  response: SalaryListApiResponse,
  params: SalaryListParams,
): SalaryListResponse {
  const fallbackPage = params.page ?? 1
  const fallbackLimit = params.limit ?? 10

  if (Array.isArray(response)) {
    return {
      data: response,
      total: response.length,
      page: fallbackPage,
      limit: fallbackLimit,
    }
  }

  const data = response.data ?? response.salaries ?? []

  return {
    data,
    total: response.total ?? response.meta?.total ?? data.length,
    page: response.page ?? response.meta?.page ?? fallbackPage,
    limit: response.limit ?? response.meta?.limit ?? fallbackLimit,
  }
}

export async function getSalaries(params: SalaryListParams = {}): Promise<SalaryListResponse> {
  const { data } = await salaryApi.get<SalaryListApiResponse>('/salaries', {
    params,
  })

  return normalizeSalaryList(data, params)
}

export async function getSalaryById(id: string): Promise<Salary> {
  const { data } = await salaryApi.get<SalaryApiResponse>(`/salaries/${id}`)

  return unwrapSalary(data)
}

export async function getSalaryByEmployeeId(employeeId: string): Promise<SalaryListResponse> {
  return getSalaries({ employeeId })
}

export async function createSalary(values: SalaryFormValues): Promise<Salary> {
  const { data } = await salaryApi.post<SalaryApiResponse>('/salaries', values)

  return unwrapSalary(data)
}

export async function updateSalary(id: string, values: SalaryFormValues): Promise<Salary> {
  const { data } = await salaryApi.put<SalaryApiResponse>(`/salaries/${id}`, values)

  return unwrapSalary(data)
}

export async function deleteSalary(id: string): Promise<void> {
  await salaryApi.delete(`/salaries/${id}`)
}
