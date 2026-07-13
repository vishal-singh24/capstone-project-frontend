import { isRouteErrorResponse, useRouteError } from 'react-router-dom'

import { StateMessage } from '@/components/ui'

export function RouteErrorBoundary() {
  const error = useRouteError()
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : 'Unable to load this route.'

  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-4">
      <StateMessage tone="danger">{message}</StateMessage>
    </main>
  )
}
