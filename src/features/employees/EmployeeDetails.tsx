import type { Employee } from './employee.types'

type EmployeeDetailsProps = {
  employee: Employee
}

const statusLabels = {
  active: 'Active',
  inactive: 'Inactive',
  on_leave: 'On leave',
}

export function EmployeeDetails({ employee }: EmployeeDetailsProps) {
  const details = [
    ['Full name', `${employee.firstName} ${employee.lastName}`],
    ['Email', employee.email],
    ['Phone', employee.phone || 'Not provided'],
    ['Department', employee.department],
    ['Designation', employee.designation],
    ['Status', statusLabels[employee.status]],
    ['Joining date', employee.joiningDate],
  ]

  return (
    <section className="rounded-md border border-slate-200 bg-white p-5">
      <dl className="grid gap-5 md:grid-cols-2">
        {details.map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm font-medium text-slate-500">{label}</dt>
            <dd className="mt-1 text-sm font-semibold text-slate-950">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
