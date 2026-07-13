import type { ColumnDef } from '@tanstack/react-table'
import { Eye, Pencil, Plus } from 'lucide-react'
import { memo, useMemo } from 'react'
import { Link } from 'react-router-dom'

import { Button, DataTable, Input, Pagination, SearchInput, Select } from '@/components/ui'

import type { Employee, EmployeeStatus } from './employee.types'
import { useEmployees } from './useEmployees'

const statusLabels: Record<EmployeeStatus, string> = {
  active: 'Active',
  inactive: 'Inactive',
  on_leave: 'On leave',
}

function EmployeeListComponent() {
  const {
    department,
    employees,
    error,
    isLoading,
    limit,
    page,
    search,
    sorting,
    status,
    total,
    updateDepartment,
    updateLimit,
    updatePage,
    updateSearch,
    updateSorting,
    updateStatus,
  } = useEmployees()

  const columns = useMemo<ColumnDef<Employee>[]>(
    () => [
      {
        accessorKey: 'firstName',
        header: 'Employee',
        cell: ({ row }) => (
          <div>
            <p className="font-medium text-slate-950">
              {row.original.firstName} {row.original.lastName}
            </p>
            <p className="text-xs text-slate-500">{row.original.email}</p>
          </div>
        ),
      },
      { accessorKey: 'department', header: 'Department' },
      { accessorKey: 'designation', header: 'Designation' },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => (
          <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
            {statusLabels[row.original.status]}
          </span>
        ),
      },
      { accessorKey: 'joiningDate', header: 'Joining date' },
      {
        id: 'actions',
        header: 'Actions',
        enableSorting: false,
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <Link
              className="grid size-8 place-items-center rounded-md text-slate-500 transition hover:bg-slate-100 hover:text-slate-950"
              to={`/employees/${row.original.id}`}
            >
              <Eye aria-hidden="true" size={16} />
            </Link>
            <Link
              className="grid size-8 place-items-center rounded-md text-slate-500 transition hover:bg-slate-100 hover:text-slate-950"
              to={`/employees/${row.original.id}/edit`}
            >
              <Pencil aria-hidden="true" size={16} />
            </Link>
          </div>
        ),
      },
    ],
    [],
  )

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 rounded-md border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="grid gap-3 md:grid-cols-3">
          <SearchInput
            onChange={(event) => updateSearch(event.target.value)}
            placeholder="Search employees"
            value={search}
          />
          <Select
            onChange={(event) => updateStatus(event.target.value as EmployeeStatus | 'all')}
            value={status}
          >
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="on_leave">On leave</option>
          </Select>
          <Input
            onChange={(event) => updateDepartment(event.target.value)}
            placeholder="Filter by department"
            value={department}
          />
        </div>
        <Link to="/employees/new">
          <Button className="w-full gap-2 lg:w-auto">
            <Plus aria-hidden="true" size={16} />
            Add Employee
          </Button>
        </Link>
      </div>

      <DataTable
        columns={columns}
        data={employees}
        emptyState="No employees match the current filters."
        error={error}
        isLoading={isLoading}
        onSortingChange={updateSorting}
        sorting={sorting}
      />

      <Pagination
        isLoading={isLoading}
        limit={limit}
        onLimitChange={updateLimit}
        onPageChange={updatePage}
        page={page}
        total={total}
      />
    </section>
  )
}

export const EmployeeList = memo(EmployeeListComponent)
