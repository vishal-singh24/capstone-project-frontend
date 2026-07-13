import { memo } from 'react'

import { Button } from './Button'
import { Select } from './Select'

type PaginationProps = {
  isLoading?: boolean
  limit: number
  onLimitChange: (limit: number) => void
  onPageChange: (page: number) => void
  page: number
  pageSizeOptions?: number[]
  total: number
}

function PaginationComponent({
  isLoading = false,
  limit,
  onLimitChange,
  onPageChange,
  page,
  pageSizeOptions = [10, 25, 50],
  total,
}: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const canGoPrevious = page > 1
  const canGoNext = page < totalPages

  return (
    <div className="flex flex-col gap-3 rounded-md border border-slate-200 bg-white p-4 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
      <span>
        Page {page} of {totalPages} &middot; {total} records
      </span>
      <div className="flex items-center gap-2">
        <Select
          className="h-9"
          onChange={(event) => onLimitChange(Number(event.target.value))}
          value={limit}
        >
          {pageSizeOptions.map((option) => (
            <option key={option} value={option}>
              {option} / page
            </option>
          ))}
        </Select>
        <Button
          disabled={!canGoPrevious || isLoading}
          onClick={() => onPageChange(page - 1)}
          variant="secondary"
        >
          Previous
        </Button>
        <Button
          disabled={!canGoNext || isLoading}
          onClick={() => onPageChange(page + 1)}
          variant="secondary"
        >
          Next
        </Button>
      </div>
    </div>
  )
}

export const Pagination = memo(PaginationComponent)
