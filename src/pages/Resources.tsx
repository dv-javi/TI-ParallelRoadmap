import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Heart, CheckCircle, Search } from 'lucide-react'
import { useResources, useUpdateResource } from '@/lib/data-hooks'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import type { ResourceCategory } from '@/types'
import { useLocale } from '@/lib/locale'

const CATEGORY_META: Record<ResourceCategory, { label: string; emoji: string }> = {
  platforms:     { label: 'Platforms & Courses', emoji: '🎓' },
  youtube:       { label: 'YouTube Channels',    emoji: '▶️'  },
  'free-labs':   { label: 'Free Labs',           emoji: '🧪' },
  documentation: { label: 'Documentation',       emoji: '📚' },
  communities:   { label: 'Communities',         emoji: '💬' },
}

export function Resources() {
  const { t } = useLocale()
  const { data: resources = [] } = useResources()
  const updateResourceMut = useUpdateResource()
  const [search, setSearch]    = useState('')
  const [activeTag, setActiveTag] = useState<string>('')

  const allTags = Array.from(new Set(resources.flatMap((r) => r.tags))).sort()

  const filtered = resources.filter((r) => {
    const q = search.toLowerCase()
    const matchSearch = !q || r.title.toLowerCase().includes(q) || r.tags.some((t) => t.includes(q))
    const matchTag = !activeTag || r.tags.includes(activeTag)
    return matchSearch && matchTag
  })

  const byCategory = (Object.keys(CATEGORY_META) as ResourceCategory[]).map((cat) => ({
    cat,
    items: filtered.filter((r) => r.category === cat),
  })).filter((g) => g.items.length > 0)

  const favCount  = resources.filter((r) => r.favorited).length
  const doneCount = resources.filter((r) => r.completed).length

  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
      className="mx-auto flex max-w-5xl flex-col gap-5">

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold text-text-primary">{t("Resources")}</h1>
          <p className="mt-1 text-sm text-text-secondary">
            <span className="font-mono-tabular font-semibold text-danger">{favCount}</span> {t("favourited ·")}{' '}
            <span className="font-mono-tabular font-semibold text-success">{doneCount}</span> {t("completed ·")}{' '}
            <span className="font-mono-tabular">{resources.length}</span> {t("total")}</p>
        </div>
        <div className="w-full sm:w-72">
          <Input leftIcon={<Search size={14} />} placeholder="Search resources or tags…"
            value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      {/* Tag pills */}
      <div className="flex flex-wrap gap-1.5">
        <button onClick={() => setActiveTag('')}
          className={cn('rounded-full border px-2.5 py-0.5 pointer-coarse:py-2 text-xs transition-colors',
            !activeTag ? 'border-accent bg-accent-soft text-accent-strong' : 'border-border text-text-muted hover:text-text-secondary')}>
          {t("All")}</button>
        {allTags.map((tag) => (
          <button key={tag} onClick={() => setActiveTag(activeTag === tag ? '' : tag)}
            className={cn('rounded-full border px-2.5 py-0.5 pointer-coarse:py-2 text-xs transition-colors',
              activeTag === tag ? 'border-accent bg-accent-soft text-accent-strong' : 'border-border text-text-muted hover:text-text-secondary')}>
            {tag}
          </button>
        ))}
      </div>

      {/* Resource groups */}
      {byCategory.length === 0 ? (
        <p className="py-16 text-center text-sm text-text-muted">{t("No resources match your filters.")}</p>
      ) : byCategory.map(({ cat, items }, gi) => (
        <motion.div key={cat} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: gi * 0.05 }}>
          <h2 className="mb-3 flex items-center gap-2 font-display text-sm font-semibold text-text-secondary">
            <span>{CATEGORY_META[cat].emoji}</span>
            {CATEGORY_META[cat].label}
            <span className="ml-auto font-mono-tabular text-xs font-normal text-text-muted">{items.length}</span>
          </h2>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((resource) => (
              <div key={resource.id}
                className={cn('group flex flex-col gap-2 rounded-xl border p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface hover:shadow-card-hover',
                  resource.completed ? 'opacity-60 hover:opacity-100' : '')}>
                <div className="flex items-start justify-between gap-2">
                  <a href={resource.url} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm font-medium text-text-primary hover:text-accent-strong transition-colors">
                    {resource.title}
                    <ExternalLink size={11} className="shrink-0 opacity-50 group-hover:opacity-100" />
                  </a>
                  <div className="flex shrink-0 items-center gap-1">
                    <button onClick={() => updateResourceMut.mutate({ id: resource.id, favorited: !resource.favorited })}
                      title={t(resource.favorited ? 'Remove from favourites' : 'Add to favourites')}
                      aria-label={t(resource.favorited ? 'Remove from favourites' : 'Add to favourites')}
                      aria-pressed={resource.favorited}
                      className={cn('rounded p-1 pointer-coarse:p-3.5 transition-colors hover:bg-surface-hover',
                        resource.favorited ? 'text-danger' : 'text-text-muted')}>
                      <Heart size={13} fill={resource.favorited ? 'currentColor' : 'none'} />
                    </button>
                    <button onClick={() => updateResourceMut.mutate({ id: resource.id, completed: !resource.completed })}
                      title={t(resource.completed ? 'Mark as not completed' : 'Mark as completed')}
                      aria-label={t(resource.completed ? 'Mark as not completed' : 'Mark as completed')}
                      aria-pressed={resource.completed}
                      className={cn('rounded p-1 pointer-coarse:p-3.5 transition-colors hover:bg-surface-hover',
                        resource.completed ? 'text-success' : 'text-text-muted')}>
                      <CheckCircle size={13} fill={resource.completed ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </div>
                {resource.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {resource.tags.map((t) => (
                      <span key={t} className="rounded-full bg-surface-raised border border-border px-1.5 py-0.5 text-[10px] text-text-muted">{t}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}
