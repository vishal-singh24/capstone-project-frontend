export type Department = {
  id: string
  name: string
  description?: string
  managerId?: string
}

export type DepartmentFormValues = {
  name: string
  description?: string
  managerId?: string
}

export * as departmentService from './department.service'
