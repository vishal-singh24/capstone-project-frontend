import { PageHeader } from '@/components/common'
import { DashboardSummary } from '@/features/dashboard'

export function DashboardPage() {
  return (
    <>
      <PageHeader description="Overview of workforce activity." title="Dashboard" />
      <DashboardSummary />
    </>
  )
}
