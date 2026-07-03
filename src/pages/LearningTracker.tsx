import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { LayoutGrid, List } from 'lucide-react'
import type { SortingState } from '@tanstack/react-table'
import { useTopics, useSetTopicStatus } from '@/lib/data-hooks'
import { FilterBar, type TrackerFilters } from '@/features/learning-tracker/FilterBar'
import { TopicTable } from '@/features/learning-tracker/TopicTable'
import { CategoryStats } from '@/features/learning-tracker/CategoryStats'
import { Button } from '@/components/ui/button'
import type { ItemStatus, CategoryId } from '@/types'

const DEFAULT_FILTERS: TrackerFilters = {
  search: '',
  category: '',
  difficulty: '',
  priority: '',
  status: '',
}

export function LearningTracker() {
  const { data: topics = [] } = useTopics()
  const setTopicStatus = useSetTopicStatus()

  const [filters, setFilters] = useState<TrackerFilters>(DEFAULT_FILTERS)
  const [sorting, setSorting] = useState<SortingState>([{ id: 'priority', desc: false }])
  const [showCategoryStats, setShowCategoryStats] = useState(true)

  /* Derived counts for the header */
  const completedCount = topics.filter((t) => t.status === 'completed').length
  const inProgressCount = topics.filter((t) => t.status === 'in-progress').length

  /* Apply all active filters */
  const filtered = useMemo(() => {
    return topics.filter((t) => {
      if (
        filters.search &&
        !t.title.toLowerCase().includes(filters.search.toLowerCase()) &&
        !t.notes.toLowerCase().includes(filters.search.toLowerCase())
      )
        return false
      if (filters.category && t.category !== filters.category) return false
      if (filters.difficulty && t.difficulty !== filters.difficulty) return false
      if (filters.priority && t.priority !== filters.priority) return false
      if (filters.status && t.status !== filters.status) return false
      return true
    })
  }, [topics, filters])

  /* Cycle status: not-started → in-progress → completed → not-started */
  const CYCLE: Record<ItemStatus, ItemStatus> = {
    'not-started': 'in-progress',
    'in-progress': 'completed',
    completed: 'not-started',
  }
  const handleToggleStatus = (id: string, current: ItemStatus) => {
    setTopicStatus.mutate({ id, status: CYCLE[current] })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="mx-auto flex max-w-[1400px] flex-col gap-5"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-text-primary">
            Learning Tracker
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            <span className="font-mono-tabular font-semibold text-success">{completedCount}</span> completed ·{' '}
            <span className="font-mono-tabular font-semibold text-info">{inProgressCount}</span> in progress ·{' '}
            <span className="font-mono-tabular font-semibold text-text-muted">{topics.length}</span> total topics
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowCategoryStats((v) => !v)}
            className="gap-1.5"
          >
            {showCategoryStats ? <List size={14} /> : <LayoutGrid size={14} />}
            {showCategoryStats ? 'Hide stats' : 'Show stats'}
          </Button>
        </div>
      </div>

      {/* Category mini-cards */}
      {showCategoryStats && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <CategoryStats
            topics={topics}
            activeCategory={filters.category}
            onSelect={(id: CategoryId | '') =>
              setFilters((f) => ({ ...f, category: id }))
            }
          />
        </motion.div>
      )}

      {/* Filters */}
      <FilterBar filters={filters} onChange={setFilters} />

      {/* Table */}
      <TopicTable
        topics={filtered}
        sorting={sorting}
        onSortingChange={setSorting}
        onToggleStatus={handleToggleStatus}
      />
    </motion.div>
  )
}
