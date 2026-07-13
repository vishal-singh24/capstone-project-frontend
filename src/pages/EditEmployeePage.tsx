import { ArrowLeft } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'

import { PageHeader } from '@/components/common'
import { Button, Skeleton, StateMessage } from '@/components/ui'
import {
  EmployeeForm,
  useEmployeeActions,
  useEmployeeDetails,
  type EmployeeFormValues,
} from '@/features/employees'

export function EditEmployeePage() {
  const { employeeId } = useParams()
  const navigate = useNavigate()
  const { error, isLoading, selectedEmployee } = useEmployeeDetails(employeeId)
  const { isSaving, update } = useEmployeeActions()

  async function handleSubmit(values: EmployeeFormValues) {
    if (!employeeId) {
      return
    }

    try {
      await update(employeeId, values)
      navigate(`/employees/${employeeId}`)
    } catch {
      return undefined
    }
  }

  return (
    <>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <PageHeader description="Update employee profile information." title="Edit Employee" />
        <Link to={employeeId ? `/employees/${employeeId}` : '/employees'}>
          <Button className="gap-2" variant="secondary">
            <ArrowLeft aria-hidden="true" size={16} />
            Back
          </Button>
        </Link>
      </div>
      {isLoading ? (
        <Skeleton className="h-80 w-full" />
      ) : error ? (
        <StateMessage tone="danger">{error}</StateMessage>
      ) : selectedEmployee ? (
        <EmployeeForm employee={selectedEmployee} isSaving={isSaving} onSubmit={handleSubmit} />
      ) : (
        <StateMessage>Employee not found.</StateMessage>
      )}
    </>
  )
}
