import { ArrowLeft, Pencil } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

import { PageHeader } from '@/components/common'
import { Button, Skeleton, StateMessage } from '@/components/ui'
import { EmployeeDetails, useEmployeeDetails } from '@/features/employees'

export function EmployeeDetailsPage() {
  const { employeeId } = useParams()
  const { error, isLoading, selectedEmployee } = useEmployeeDetails(employeeId)

  return (
    <>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <PageHeader
          description="Employee profile and assignment information."
          title="Employee Details"
        />
        <div className="flex gap-2">
          <Link to="/employees">
            <Button className="gap-2" variant="secondary">
              <ArrowLeft aria-hidden="true" size={16} />
              Back
            </Button>
          </Link>
          {employeeId ? (
            <Link to={`/employees/${employeeId}/edit`}>
              <Button className="gap-2">
                <Pencil aria-hidden="true" size={16} />
                Edit
              </Button>
            </Link>
          ) : null}
        </div>
      </div>
      {isLoading ? (
        <Skeleton className="h-56 w-full" />
      ) : error ? (
        <StateMessage tone="danger">{error}</StateMessage>
      ) : selectedEmployee ? (
        <EmployeeDetails employee={selectedEmployee} />
      ) : (
        <StateMessage>Employee not found.</StateMessage>
      )}
    </>
  )
}
