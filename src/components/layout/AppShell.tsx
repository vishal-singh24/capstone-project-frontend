import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'

import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { logout } from '@/features/auth'
import { useDisclosure } from '@/hooks'

import { Footer } from './Footer'
import { Navbar } from './Navbar'
import { Sidebar } from './Sidebar'

export function AppShell() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const mobileSidebar = useDisclosure()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const user = useAppSelector((state) => state.auth.user)

  async function handleLogout() {
    await dispatch(logout())
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <Sidebar
        collapsed={isSidebarCollapsed}
        isMobileOpen={mobileSidebar.isOpen}
        onCloseMobile={mobileSidebar.close}
        onLogout={handleLogout}
        onToggleCollapsed={() => setIsSidebarCollapsed((current) => !current)}
        user={user}
      />
      <div
        className={[
          'flex min-h-screen flex-col transition-[margin] duration-300',
          isSidebarCollapsed ? 'md:ml-20' : 'md:ml-72',
        ].join(' ')}
      >
        <Navbar onOpenSidebar={mobileSidebar.open} />
        <main className="flex-1 px-4 py-6 md:px-6">
          <div className="mx-auto w-full max-w-7xl">
            <Outlet />
          </div>
        </main>
        <Footer />
      </div>
    </div>
  )
}
