import { memo, type ReactNode } from 'react'

type StateMessageProps = {
  children: ReactNode
  tone?: 'neutral' | 'danger'
}

function StateMessageComponent({ children, tone = 'neutral' }: StateMessageProps) {
  const styles =
    tone === 'danger'
      ? 'border-red-200 bg-red-50 text-red-700'
      : 'border-slate-200 bg-white text-slate-600'

  return <div className={['rounded-md border p-5 text-sm', styles].join(' ')}>{children}</div>
}

export const StateMessage = memo(StateMessageComponent)
