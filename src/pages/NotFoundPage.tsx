import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-4 text-center">
      <section>
        <h1 className="text-3xl font-semibold text-slate-950">Page not found</h1>
        <Link className="mt-4 inline-block text-sm font-medium text-slate-700 underline" to="/">
          Return to dashboard
        </Link>
      </section>
    </main>
  )
}
