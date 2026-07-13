import { PageHeader } from '@/components/common'

export function ProfilePage() {
  return (
    <>
      <PageHeader description="Personal account and preferences." title="Profile" />
      <div className="rounded-md border border-slate-200 bg-white p-6 text-sm text-slate-600">
        Profile settings will be added here.
      </div>
    </>
  )
}
