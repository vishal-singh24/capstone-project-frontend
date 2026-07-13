export type Salary = {
  id: string
  employeeId: string
  basicPay: number
  allowances: number
  deductions: number
  netPay: number
  effectiveFrom: string
}

export type SalaryFormValues = {
  employeeId: string
  basicPay: number
  allowances: number
  deductions: number
  effectiveFrom: string
}

export type SalaryListParams = {
  employeeId?: string
  page?: number
  limit?: number
}

export type SalaryListResponse = {
  data: Salary[]
  total: number
  page: number
  limit: number
}
