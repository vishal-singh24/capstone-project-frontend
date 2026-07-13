import { Building2, LayoutDashboard, UserRound, UsersRound, type LucideIcon } from 'lucide-react'

export type NavigationItem = {
  to: string
  label: string
  icon: LucideIcon
}

export const navigationItems: NavigationItem[] = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/employees', label: 'Employees', icon: UsersRound },
  { to: '/departments', label: 'Departments', icon: Building2 },
  { to: '/profile', label: 'Profile', icon: UserRound },
]
