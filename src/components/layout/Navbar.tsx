import { Bell, Menu, Search } from 'lucide-react'

import { Breadcrumb } from './Breadcrumb'

type NavbarProps = {
  onOpenSidebar: () => void
}

export function Navbar({ onOpenSidebar }: NavbarProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="flex h-16 items-center gap-3 px-4 md:px-6">
        <button
          aria-label="Open sidebar"
          className="grid size-10 place-items-center rounded-md text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 md:hidden"
          onClick={onOpenSidebar}
          type="button"
        >
          <Menu aria-hidden="true" size={20} />
        </button>

        <div className="min-w-0 flex-1">
          <Breadcrumb />
        </div>

        <div className="hidden min-w-64 items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500 lg:flex">
          <Search aria-hidden="true" size={16} />
          <span>Search employees, departments...</span>
        </div>

        <button
          aria-label="Notifications"
          className="grid size-10 place-items-center rounded-md border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-slate-950"
          type="button"
        >
          <Bell aria-hidden="true" size={18} />
        </button>
      </div>
    </header>
  )
}
