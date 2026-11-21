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
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
      {CATEGORY_LIST.map((cat, i) => {
        const inCat = topics.filter((t) => t.category === cat.id)
        const done = inCat.filter((t) => t.status === 'completed').length
        const pct = inCat.length ? Math.round((done / inCat.length) * 100) : 0
        const color = `var(${cat.colorVar})`
        const isActive = activeCategory === cat.id

        return (
          <motion.button
            key={cat.id}
            type="button"
            aria-pressed={isActive}
            aria-label={`${cat.label}: ${done} of ${inCat.length} complete. Filter topics.`}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            onClick={() => onSelect(isActive ? '' : cat.id)}
            className="relative flex min-w-0 flex-col rounded-xl border p-3 text-left transition-all hover:border-border-strong"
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
              className="truncate text-[10px] font-semibold uppercase tracking-wide sm:text-[11px]"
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
            <span className="mt-1.5 text-[10px] text-text-muted">{pct}% complete · show topics</span>
          </motion.button>
        )
      })}
    </div>
  )
}
