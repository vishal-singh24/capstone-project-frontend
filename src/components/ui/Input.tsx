import { memo, type InputHTMLAttributes } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  error?: string
}

function InputComponent({ className = '', error, ...props }: InputProps) {
  return (
    <>
      <input
        className={[
          'h-10 w-full rounded-md border px-3 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:ring-2 focus:ring-slate-900/10',
          error ? 'border-red-300 focus:border-red-600' : 'border-slate-300 focus:border-slate-900',
          className,
        ].join(' ')}
        {...props}
      />
      {error ? <span className="mt-1 block text-xs text-red-600">{error}</span> : null}
    </>
  )
}

export const Input = memo(InputComponent)
