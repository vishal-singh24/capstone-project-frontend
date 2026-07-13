import { ChevronRight, Home } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

import { navigationItems } from './navigation'

function getLabel(pathname: string, segment: string) {
  const matchedItem = navigationItems.find((item) => item.to === pathname)

  if (matchedItem) {
    return matchedItem.label
  }

  return segment
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

export function Breadcrumb() {
  const { pathname } = useLocation()
  const segments = pathname.split('/').filter(Boolean)

  if (segments.length === 0) {
    return (
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-slate-500">
        <Home aria-hidden="true" size={16} />
        <span className="font-medium text-slate-900">Dashboard</span>
      </nav>
    )
  }

  return (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center gap-2 text-sm text-slate-500"
    >
      <Link className="inline-flex items-center gap-2 transition hover:text-slate-900" to="/">
        <Home aria-hidden="true" size={16} />
        Dashboard
      </Link>
      {segments.map((segment, index) => {
        const path = `/${segments.slice(0, index + 1).join('/')}`
        const isLast = index === segments.length - 1

        return (
          <span className="inline-flex items-center gap-2" key={path}>
            <ChevronRight aria-hidden="true" size={14} />
            {isLast ? (
              <span className="font-medium text-slate-900">{getLabel(path, segment)}</span>
            ) : (
              <Link className="transition hover:text-slate-900" to={path}>
                {getLabel(path, segment)}
              </Link>
            )}
          </span>
        )
      })}
    </nav>
  )
}
