import { motion } from 'framer-motion'
import { CATEGORY_LIST, type CategoryId } from '@/types'
import type { Topic } from '@/types'

interface CategoryStatsProps {
  topics: Topic[]
  activeCategory: string
  onSelect: (id: CategoryId | '') => void
}

export function CategoryStats({ topics, activeCategory, onSelect }: CategoryStatsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {CATEGORY_LIST.map((cat, i) => {
        const inCat = topics.filter((t) => t.category === cat.id)
        const done = inCat.filter((t) => t.status === 'completed').length
        const pct = inCat.length ? Math.round((done / inCat.length) * 100) : 0
        const color = `var(${cat.colorVar})`
        const isActive = activeCategory === cat.id

        return (
          <motion.button
            key={cat.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            onClick={() => onSelect(isActive ? '' : cat.id)}
            className="relative flex min-w-[130px] shrink-0 flex-col rounded-xl border p-3 text-left transition-all"
            style={{
              borderColor: isActive
                ? `color-mix(in oklab, ${color} 50%, transparent)`
                : 'var(--color-border)',
              backgroundColor: isActive
                ? `color-mix(in oklab, ${color} 10%, var(--color-surface))`
                : 'var(--color-surface)',
            }}
          >
            <span
              className="text-[11px] font-semibold uppercase tracking-wide"
              style={{ color }}
            >
              {cat.label}
            </span>
            <span className="mt-1 font-mono-tabular text-xl font-semibold text-text-primary">
              {done}
              <span className="text-sm text-text-muted">/{inCat.length}</span>
            </span>

            {/* Progress bar */}
            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-surface-raised">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: color }}
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.5, delay: i * 0.03 + 0.1 }}
              />
            </div>
          </motion.button>
        )
      })}
    </div>
  )
}
