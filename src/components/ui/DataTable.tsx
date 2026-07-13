import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from '@tanstack/react-table'
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'
import type { ReactNode } from 'react'

import { Skeleton } from './Skeleton'
import { StateMessage } from './StateMessage'

type DataTableProps<TData> = {
  columns: ColumnDef<TData>[]
  data: TData[]
  emptyState?: ReactNode
  error?: string | null
  isLoading?: boolean
  onSortingChange?: (sorting: SortingState) => void
  sorting?: SortingState
}

export function DataTable<TData>({
  columns,
  data,
  emptyState,
  error,
  isLoading = false,
  onSortingChange,
  sorting = [],
}: DataTableProps<TData>) {
  // TanStack Table intentionally returns non-memoizable helpers from this hook.
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    manualSorting: Boolean(onSortingChange),
    onSortingChange: (updater) => {
      const nextSorting = typeof updater === 'function' ? updater(sorting) : updater
      onSortingChange?.(nextSorting)
    },
    state: {
      sorting,
    },
  })

  if (error) {
    return <StateMessage tone="danger">{error}</StateMessage>
  }

  return (
    <div className="overflow-hidden rounded-md border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-slate-100 text-slate-700">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const sorted = header.column.getIsSorted()

                  return (
                    <th className="px-4 py-3 font-medium" key={header.id}>
                      {header.column.getCanSort() ? (
                        <button
                          className="inline-flex items-center gap-2 text-left"
                          onClick={header.column.getToggleSortingHandler()}
                          type="button"
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {sorted === 'asc' ? (
                            <ArrowUp aria-hidden="true" size={14} />
                          ) : sorted === 'desc' ? (
                            <ArrowDown aria-hidden="true" size={14} />
                          ) : (
                            <ArrowUpDown aria-hidden="true" size={14} />
                          )}
                        </button>
                      ) : (
                        flexRender(header.column.columnDef.header, header.getContext())
                      )}
                    </th>
                  )
                })}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-slate-200">
            {isLoading ? (
              Array.from({ length: 5 }).map((_, index) => (
                <tr key={index}>
                  {columns.map((column, columnIndex) => (
                    <td className="px-4 py-4" key={`${column.id ?? columnIndex}-${index}`}>
                      <Skeleton className="h-4" />
                    </td>
                  ))}
                </tr>
              ))
            ) : table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <tr className="transition hover:bg-slate-50" key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <td className="px-4 py-3 text-slate-700" key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td className="px-4 py-10 text-center text-slate-500" colSpan={columns.length}>
                  {emptyState ?? 'No records found.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
