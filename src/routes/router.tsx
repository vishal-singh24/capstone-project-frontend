/* eslint-disable react-refresh/only-export-components */
import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter } from 'react-router-dom'

import { PageLoader, RouteErrorBoundary } from '@/components/common'
import { RootLayout } from '@/layouts'
import { ProtectedRoute } from './ProtectedRoute'

const AddEmployeePage = lazy(() =>
  import('@/pages/AddEmployeePage').then((module) => ({ default: module.AddEmployeePage })),
)
const DashboardPage = lazy(() =>
  import('@/pages/DashboardPage').then((module) => ({ default: module.DashboardPage })),
)
const DepartmentsPage = lazy(() =>
  import('@/pages/DepartmentsPage').then((module) => ({ default: module.DepartmentsPage })),
)
const EditEmployeePage = lazy(() =>
  import('@/pages/EditEmployeePage').then((module) => ({ default: module.EditEmployeePage })),
)
const EmployeeDetailsPage = lazy(() =>
  import('@/pages/EmployeeDetailsPage').then((module) => ({
    default: module.EmployeeDetailsPage,
  })),
)
const EmployeesPage = lazy(() =>
  import('@/pages/EmployeesPage').then((module) => ({ default: module.EmployeesPage })),
)
const LoginPage = lazy(() =>
  import('@/pages/LoginPage').then((module) => ({ default: module.LoginPage })),
)
const ProfilePage = lazy(() =>
  import('@/pages/ProfilePage').then((module) => ({ default: module.ProfilePage })),
)

function withSuspense(element: ReactNode) {
  return <Suspense fallback={<PageLoader />}>{element}</Suspense>
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <ProtectedRoute />,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        element: <RootLayout />,
        children: [
          { index: true, element: withSuspense(<DashboardPage />) },
          { path: 'employees', element: withSuspense(<EmployeesPage />) },
          { path: 'employees/new', element: withSuspense(<AddEmployeePage />) },
          { path: 'employees/:employeeId', element: withSuspense(<EmployeeDetailsPage />) },
          { path: 'employees/:employeeId/edit', element: withSuspense(<EditEmployeePage />) },
          { path: 'departments', element: withSuspense(<DepartmentsPage />) },
          { path: 'profile', element: withSuspense(<ProfilePage />) },
        ],
      },
    ],
  },
  {
    path: '/login',
    element: withSuspense(<LoginPage />),
    errorElement: <RouteErrorBoundary />,
  },
])
