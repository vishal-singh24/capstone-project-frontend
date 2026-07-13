import { Search } from 'lucide-react'
import { memo, type InputHTMLAttributes } from 'react'

type SearchInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>

function SearchInputComponent({ className = '', ...props }: SearchInputProps) {
  return (
    <label className="relative block">
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        size={16}
      />
      <input
        className={[
          'h-10 w-full rounded-md border border-slate-300 pl-9 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10',
          className,
        ].join(' ')}
        type="search"
        {...props}
      />
    </label>
  )
}

export const SearchInput = memo(SearchInputComponent)
