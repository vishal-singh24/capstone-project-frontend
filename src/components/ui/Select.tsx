import { memo, type SelectHTMLAttributes } from 'react'

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  error?: string
}

function SelectComponent({ children, className = '', error, ...props }: SelectProps) {
  return (
    <>
      <select
        className={[
          'h-10 w-full rounded-md border px-3 text-sm text-slate-950 outline-none transition focus:ring-2 focus:ring-slate-900/10',
          error ? 'border-red-300 focus:border-red-600' : 'border-slate-300 focus:border-slate-900',
          className,
        ].join(' ')}
        {...props}
      >
        {children}
      </select>
      {error ? <span className="mt-1 block text-xs text-red-600">{error}</span> : null}
    </>
  )
}

export const Select = memo(SelectComponent)
