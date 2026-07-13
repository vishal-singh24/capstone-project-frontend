import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const employeeTrend = [
  { month: 'Jan', employees: 42 },
  { month: 'Feb', employees: 48 },
  { month: 'Mar', employees: 52 },
  { month: 'Apr', employees: 57 },
]

export function DashboardSummary() {
  return (
    <div className="h-72 rounded-md border border-slate-200 bg-white p-4">
      <ResponsiveContainer height="100%" width="100%">
        <BarChart data={employeeTrend}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="employees" fill="#0f172a" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
