import { PageHeader } from '@/components/common'
import { EmployeeList } from '@/features/employees'

export function EmployeesPage() {
  return (
    <>
      <PageHeader description="Employee records and assignments." title="Employees" />
      <EmployeeList />
    </>
  )
}
