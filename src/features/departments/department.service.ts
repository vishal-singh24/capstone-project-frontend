import { departmentApi } from '@/api'

import type { Department, DepartmentFormValues } from './index'

type DepartmentApiResponse = Department | { data: Department }
type DepartmentListApiResponse = Department[] | { data?: Department[]; departments?: Department[] }

function unwrapDepartment(response: DepartmentApiResponse): Department {
  return 'data' in response ? response.data : response
}

function unwrapDepartments(response: DepartmentListApiResponse): Department[] {
  return Array.isArray(response) ? response : (response.data ?? response.departments ?? [])
}

export async function getDepartments(): Promise<Department[]> {
  const { data } = await departmentApi.get<DepartmentListApiResponse>('/departments')

  return unwrapDepartments(data)
}

export async function getDepartmentById(id: string): Promise<Department> {
  const { data } = await departmentApi.get<DepartmentApiResponse>(`/departments/${id}`)

  return unwrapDepartment(data)
}

export async function createDepartment(values: DepartmentFormValues): Promise<Department> {
  const { data } = await departmentApi.post<DepartmentApiResponse>('/departments', values)

  return unwrapDepartment(data)
}

export async function updateDepartment(
  id: string,
  values: DepartmentFormValues,
): Promise<Department> {
  const { data } = await departmentApi.put<DepartmentApiResponse>(`/departments/${id}`, values)

  return unwrapDepartment(data)
}

export async function deleteDepartment(id: string): Promise<void> {
  await departmentApi.delete(`/departments/${id}`)
}
