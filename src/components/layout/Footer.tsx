import { APP_NAME } from '@/constants'

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-4 py-4 text-sm text-slate-500 md:px-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <span>{APP_NAME}</span>
        <span>Built for internal workforce operations</span>
      </div>
    </footer>
  )
}
