import type { Difficulty, ItemStatus, Priority } from '@/types'
import { Badge, ColorBadge } from '@/components/ui/badge'
import { CATEGORIES, type CategoryId } from '@/types'
import { useLocale } from '@/lib/locale'

const STATUS_CONFIG: Record<ItemStatus, { label: string; variant: 'success' | 'info' | 'default' }> = {
  completed: { label: 'Completed', variant: 'success' },
  'in-progress': { label: 'In Progress', variant: 'info' },
  'not-started': { label: 'Not Started', variant: 'default' },
}

export function StatusBadge({ status }: { status: ItemStatus }) {
  const { t } = useLocale()
  const config = STATUS_CONFIG[status]
  return <Badge variant={config.variant}>{t(config.label)}</Badge>
}

const PRIORITY_CONFIG: Record<Priority, { label: string; variant: 'danger' | 'warning' | 'default' }> = {
  high: { label: 'High', variant: 'danger' },
  medium: { label: 'Medium', variant: 'warning' },
  low: { label: 'Low', variant: 'default' },
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  const { t } = useLocale()
  const config = PRIORITY_CONFIG[priority]
  return <Badge variant={config.variant}>{t(config.label)}</Badge>
}

const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
}

const DIFFICULTY_DOTS: Record<Difficulty, number> = {
  beginner: 1,
  intermediate: 2,
  advanced: 3,
}

const DIFFICULTY_COLOR: Record<Difficulty, string> = {
  beginner: 'var(--color-diff-easy)',
  intermediate: 'var(--color-diff-medium)',
  advanced: 'var(--color-diff-hard)',
}

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  const { t } = useLocale()
  const filled = DIFFICULTY_DOTS[difficulty]
  const color = DIFFICULTY_COLOR[difficulty]
  return (
    <span className="inline-flex items-center gap-1.5 text-xs" style={{ color }} title={DIFFICULTY_LABEL[difficulty]}>
      <span className="flex gap-0.5">
        {[1, 2, 3].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: i <= filled ? color : 'var(--color-border-strong)' }}
          />
        ))}
      </span>
      {t(DIFFICULTY_LABEL[difficulty])}
    </span>
  )
}

export function CategoryBadge({ category }: { category: CategoryId }) {
  const { t } = useLocale()
  const cat = CATEGORIES[category]
  return <ColorBadge color={`var(${cat.colorVar})`} label={t(cat.label)} />
}
