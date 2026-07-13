import { LoginForm } from '@/features/auth'

export function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-4">
      <section className="w-full max-w-sm rounded-md border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="mb-1 text-xl font-semibold text-slate-950">Employee Manager</h1>
        <p className="mb-6 text-sm text-slate-600">Sign in to continue.</p>
        <LoginForm />
      </section>
    </main>
  )
}
