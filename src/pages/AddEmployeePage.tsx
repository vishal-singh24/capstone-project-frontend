import { ArrowLeft } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

import { PageHeader } from '@/components/common'
import { Button } from '@/components/ui'
import { EmployeeForm, useEmployeeActions, type EmployeeFormValues } from '@/features/employees'

export function AddEmployeePage() {
  const navigate = useNavigate()
  const { create, isSaving } = useEmployeeActions()

  async function handleSubmit(values: EmployeeFormValues) {
    try {
      const employee = await create(values)
      navigate(`/employees/${employee.id}`)
    } catch {
      return undefined
    }
  }

  return (
    <>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <PageHeader description="Create a new employee record." title="Add Employee" />
        <Link to="/employees">
          <Button className="gap-2" variant="secondary">
            <ArrowLeft aria-hidden="true" size={16} />
            Back
          </Button>
        </Link>
      </div>
      <EmployeeForm isSaving={isSaving} onSubmit={handleSubmit} />
    </>
  )
}
