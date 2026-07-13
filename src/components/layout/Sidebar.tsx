import { ChevronLeft, ChevronRight, LogOut, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'

import type { AuthUser } from '@/features/auth'

import { navigationItems } from './navigation'

type SidebarProps = {
  collapsed: boolean
  isMobileOpen: boolean
  onCloseMobile: () => void
  onLogout: () => void
  onToggleCollapsed: () => void
  user: AuthUser | null
}

export function Sidebar({
  collapsed,
  isMobileOpen,
  onCloseMobile,
  onLogout,
  onToggleCollapsed,
  user,
}: SidebarProps) {
  const sidebarWidth = collapsed ? 'md:w-20' : 'md:w-72'

  return (
    <>
      <button
        aria-label="Close sidebar overlay"
        className={[
          'fixed inset-0 z-30 bg-slate-950/40 transition-opacity md:hidden',
          isMobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        ].join(' ')}
        onClick={onCloseMobile}
        type="button"
      />
      <aside
        className={[
          'fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-slate-200 bg-white shadow-xl shadow-slate-950/5 transition-all duration-300 md:translate-x-0 md:shadow-none',
          sidebarWidth,
          isMobileOpen ? 'translate-x-0' : '-translate-x-full',
        ].join(' ')}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="grid size-9 shrink-0 place-items-center rounded-md bg-slate-950 text-sm font-semibold text-white">
              EM
            </div>
            {!collapsed ? (
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-950">Employee Manager</p>
                <p className="truncate text-xs text-slate-500">Workforce operations</p>
              </div>
            ) : null}
          </div>
          <button
            aria-label="Close sidebar"
            className="grid size-9 place-items-center rounded-md text-slate-500 transition hover:bg-slate-100 hover:text-slate-950 md:hidden"
            onClick={onCloseMobile}
            type="button"
          >
            <X aria-hidden="true" size={18} />
          </button>
          <button
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="hidden size-9 place-items-center rounded-md text-slate-500 transition hover:bg-slate-100 hover:text-slate-950 md:grid"
            onClick={onToggleCollapsed}
            type="button"
          >
            {collapsed ? (
              <ChevronRight aria-hidden="true" size={18} />
            ) : (
              <ChevronLeft aria-hidden="true" size={18} />
            )}
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {navigationItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              className={({ isActive }) =>
                [
                  'group flex h-11 items-center rounded-md px-3 text-sm font-medium transition',
                  collapsed ? 'justify-center gap-0 md:px-0' : 'gap-3',
                  isActive
                    ? 'bg-slate-950 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950',
                ].join(' ')
              }
              end={to === '/'}
              key={to}
              onClick={onCloseMobile}
              title={collapsed ? label : undefined}
              to={to}
            >
              <Icon aria-hidden="true" className="shrink-0" size={18} />
              {!collapsed ? <span className="truncate">{label}</span> : null}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-slate-200 p-3">
          <div
            className={[
              'mb-3 flex items-center rounded-md bg-slate-50 p-3',
              collapsed ? 'justify-center md:p-2' : 'gap-3',
            ].join(' ')}
          >
            <div className="grid size-9 shrink-0 place-items-center rounded-full bg-slate-200 text-xs font-semibold text-slate-700">
              {(user?.name ?? user?.email ?? 'U').charAt(0).toUpperCase()}
            </div>
            {!collapsed ? (
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-slate-900">
                  {user?.name ?? 'Signed in'}
                </p>
                <p className="truncate text-xs text-slate-500">{user?.email ?? 'Active session'}</p>
              </div>
            ) : null}
          </div>
          <button
            className={[
              'flex h-10 w-full items-center rounded-md text-sm font-medium text-slate-600 transition hover:bg-red-50 hover:text-red-700',
              collapsed ? 'justify-center px-0' : 'gap-3 px-3',
            ].join(' ')}
            onClick={onLogout}
            title={collapsed ? 'Logout' : undefined}
            type="button"
          >
            <LogOut aria-hidden="true" size={18} />
            {!collapsed ? 'Logout' : null}
          </button>
        </div>
      </aside>
    </>
  )
}
