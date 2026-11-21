import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
  type Updater,
} from '@tanstack/react-table'
import { ArrowUpDown, ArrowUp, ArrowDown, Clock, CheckCircle2, Circle, PlayCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Topic, ItemStatus } from '@/types'
import {
  CategoryBadge,
  DifficultyBadge,
  PriorityBadge,
  StatusBadge,
} from '@/components/shared/badges'
import { cn } from '@/lib/utils'

interface TopicTableProps {
  topics: Topic[]
  sorting: SortingState
  onSortingChange: (updater: Updater<SortingState>) => void
  onToggleStatus: (id: string, current: ItemStatus) => void
}

function StatusToggle({ status, onToggle }: { status: ItemStatus; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        onToggle()
      }}
      aria-label={`Status: ${status}. Click to advance`}
      className="flex items-center justify-center rounded-md p-1 pointer-coarse:p-3 transition-colors hover:bg-surface-hover active:scale-95"
    >
      {status === 'completed' && <CheckCircle2 size={18} className="text-success" />}
      {status === 'in-progress' && <PlayCircle size={18} className="text-info" />}
      {status === 'not-started' && <Circle size={18} className="text-text-muted" />}
    </button>
  )
}

function SortIcon({ sorted }: { sorted: false | 'asc' | 'desc' }) {
  if (!sorted) return <ArrowUpDown size={13} className="text-text-muted opacity-40 group-hover:opacity-100" />
  if (sorted === 'asc') return <ArrowUp size={13} className="text-accent" />
  return <ArrowDown size={13} className="text-accent" />
}

export function TopicTable({ topics, sorting, onSortingChange, onToggleStatus }: TopicTableProps) {
  const columns = useMemo<ColumnDef<Topic>[]>(
    () => [
      {
        id: 'status-toggle',
        header: '',
        size: 36,
        cell: ({ row }) => (
          <StatusToggle
            status={row.original.status}
            onToggle={() => onToggleStatus(row.original.id, row.original.status)}
          />
        ),
        enableSorting: false,
      },
      {
        accessorKey: 'title',
        header: 'Topic',
        size: 220,
        cell: ({ row }) => (
          <Link
            to={`/learning-tracker/${row.original.id}`}
            className="block truncate font-medium text-text-primary hover:text-accent-strong transition-colors"
          >
            {row.original.title}
          </Link>
        ),
      },
      {
        accessorKey: 'category',
        header: 'Category',
        size: 180,
        cell: ({ row }) => <CategoryBadge category={row.original.category} />,
        sortingFn: (a, b) =>
          a.original.category.localeCompare(b.original.category),
      },
      {
        accessorKey: 'difficulty',
        header: 'Difficulty',
        size: 130,
        cell: ({ row }) => <DifficultyBadge difficulty={row.original.difficulty} />,
        sortingFn: (a, b) => {
          const w = { beginner: 0, intermediate: 1, advanced: 2 }
          return w[a.original.difficulty] - w[b.original.difficulty]
        },
      },
      {
        accessorKey: 'priority',
        header: 'Priority',
        size: 100,
        cell: ({ row }) => <PriorityBadge priority={row.original.priority} />,
        sortingFn: (a, b) => {
          const w = { high: 0, medium: 1, low: 2 }
          return w[a.original.priority] - w[b.original.priority]
        },
      },
      {
        accessorKey: 'estimatedHours',
        header: 'Est. Time',
        size: 100,
        cell: ({ row }) => (
          <span className="flex items-center gap-1 font-mono-tabular text-sm text-text-secondary">
            <Clock size={12} />
            {row.original.estimatedHours}h
          </span>
        ),
      },
      {
        accessorKey: 'status',
        header: 'Status',
        size: 130,
        cell: ({ row }) => <StatusBadge status={row.original.status} />,
      },
      {
        accessorKey: 'completedAt',
        header: 'Completed',
        size: 120,
        cell: ({ row }) =>
          row.original.completedAt ? (
            <span className="font-mono-tabular text-xs text-text-muted">
              {row.original.completedAt}
            </span>
          ) : (
            <span className="text-xs text-text-muted">—</span>
          ),
      },
      {
        accessorKey: 'notes',
        header: 'Notes',
        size: 200,
        enableSorting: false,
        cell: ({ row }) =>
          row.original.notes ? (
            <span className="max-w-[180px] truncate text-xs text-text-muted" title={row.original.notes}>
              {row.original.notes}
            </span>
          ) : (
            <span className="text-xs text-text-muted">—</span>
          ),
      },
    ],
    [onToggleStatus]
  )

  const table = useReactTable({
    data: topics,
    columns,
    state: { sorting },
    onSortingChange,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    manualSorting: false,
  })

  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[640px] table-fixed border-collapse text-sm">
        <thead className="border-b border-border bg-surface-raised">
          {table.getHeaderGroups().map((hg) => (
            <tr key={hg.id}>
              {hg.headers.map((header) => (
                <th
                  key={header.id}
                  scope="col"
                  style={{ width: header.getSize() }}
                  aria-sort={
                    header.column.getCanSort()
                      ? header.column.getIsSorted() === 'asc'
                        ? 'ascending'
                        : header.column.getIsSorted() === 'desc'
                          ? 'descending'
                          : 'none'
                      : undefined
                  }
                  className={cn(
                    'px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-text-muted',
                    header.column.getCanSort() && 'cursor-pointer select-none'
                  )}
                  onClick={header.column.getToggleSortingHandler()}
                >
                  {header.isPlaceholder ? null : (
                    <span className="group flex items-center gap-1.5">
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {header.column.getCanSort() && (
                        <SortIcon sorted={header.column.getIsSorted()} />
                      )}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="divide-y divide-border bg-surface">
          <AnimatePresence initial={false}>
            {table.getRowModel().rows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="py-16 text-center text-sm text-text-muted"
                >
                  No topics match your filters.
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row, i) => (
                <motion.tr
                  key={row.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.12, delay: i * 0.01 }}
                  className={cn(
                    'group transition-colors hover:bg-surface-hover',
                    row.original.status === 'completed' && 'opacity-60 hover:opacity-100'
                  )}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="overflow-hidden px-4 py-3">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </motion.tr>
              ))
            )}
          </AnimatePresence>
        </tbody>
      </table>

      {/* Row count footer */}
      <div className="border-t border-border bg-surface-raised px-4 py-2.5">
        <span className="font-mono-tabular text-xs text-text-muted">
          {table.getRowModel().rows.length} topic
          {table.getRowModel().rows.length !== 1 ? 's' : ''}
          {topics.length !== table.getRowModel().rows.length &&
            ` (filtered from ${topics.length})`}
        </span>
      </div>
    </div>
  )
}
