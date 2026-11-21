import { Link } from 'react-router-dom'
import { Clock } from 'lucide-react'
import type { Topic } from '@/types'
import { CategoryBadge, PriorityBadge } from '@/components/shared/badges'
import { useLocale } from '@/lib/locale'

export function UpcomingTopics({ topics }: { topics: Topic[] }) {
  const { t } = useLocale()
  if (topics.length === 0) {
    return <p className="py-6 text-center text-sm text-text-muted">{t('Everything is completed. 🎉')}</p>
  }

  return (
    <ul className="divide-y divide-border">
      {topics.map((topic) => (
        <li key={topic.id}>
          <Link
            to={`/learning-tracker/${topic.id}`}
            className="flex items-center justify-between gap-3 py-3 transition-colors hover:bg-surface-hover -mx-2 px-2 rounded-lg"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-text-primary">{topic.title}</p>
              <div className="mt-1 flex items-center gap-2">
                <CategoryBadge category={topic.category} />
                <span className="flex items-center gap-1 text-xs text-text-muted">
                  <Clock size={11} />
                  {topic.estimatedHours}h
                </span>
              </div>
            </div>
            <PriorityBadge priority={topic.priority} />
          </Link>
        </li>
      ))}
    </ul>
  )
}
