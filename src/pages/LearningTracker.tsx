import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpenCheck, Clock3, Flame, Play, Target, TrendingUp } from 'lucide-react'
import type { SortingState } from '@tanstack/react-table'
import { useTopics, useSetTopicStatus, useUserStats, usePomodoroSessions } from '@/lib/data-hooks'
import { FilterBar, type TrackerFilters } from '@/features/learning-tracker/FilterBar'
import { TopicTable } from '@/features/learning-tracker/TopicTable'
import { CategoryStats } from '@/features/learning-tracker/CategoryStats'
import { HoursPerWeekChart } from '@/components/dashboard/charts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { hoursPerWeek, upcomingTopics } from '@/lib/stats'
import type { ItemStatus, CategoryId } from '@/types'
import { useLocale } from '@/lib/locale'

const DEFAULT_FILTERS: TrackerFilters = { search: '', category: '', difficulty: '', priority: '', status: '' }

export function LearningTracker() {
  const { t } = useLocale()
  const { data: topics = [], isLoading } = useTopics()
  const { data: stats } = useUserStats()
  const { data: sessions = [] } = usePomodoroSessions()
  const setTopicStatus = useSetTopicStatus()
  const [filters, setFilters] = useState<TrackerFilters>(DEFAULT_FILTERS)
  const [sorting, setSorting] = useState<SortingState>([{ id: 'priority', desc: false }])

  const completed = topics.filter((topic) => topic.status === 'completed').length
  const inProgress = topics.filter((topic) => topic.status === 'in-progress').length
  const total = topics.length
  const completion = total ? Math.round((completed / total) * 100) : 0
  const completedEstimate = topics.filter((topic) => topic.status === 'completed').reduce((sum, topic) => sum + topic.estimatedHours, 0)
  const loggedHours = sessions.reduce((sum, session) => sum + session.duration_minutes / 60, 0)
  const totalHours = Math.round((completedEstimate + loggedHours) * 10) / 10
  const sessionData = sessions.map((session) => ({ id: session.id, date: session.date, durationMinutes: session.duration_minutes, topicId: session.topic_id }))
  const weekData = hoursPerWeek(topics, sessionData)
  const nextTopics = upcomingTopics(topics, 3)

  const filtered = useMemo(() => topics.filter((topic) => {
    const search = filters.search.trim().toLowerCase()
    if (search && !topic.title.toLowerCase().includes(search) && !topic.notes.toLowerCase().includes(search)) return false
    if (filters.category && topic.category !== filters.category) return false
    if (filters.difficulty && topic.difficulty !== filters.difficulty) return false
    if (filters.priority && topic.priority !== filters.priority) return false
    if (filters.status && topic.status !== filters.status) return false
    return true
  }), [topics, filters])

  const cycle: Record<ItemStatus, ItemStatus> = { 'not-started': 'in-progress', 'in-progress': 'completed', completed: 'not-started' }
  const handleToggleStatus = (id: string, current: ItemStatus) => setTopicStatus.mutate({ id, status: cycle[current] })
  const continueTopic = topics.find((topic) => topic.status === 'in-progress') ?? nextTopics[0]

  if (isLoading) return <div className="mx-auto max-w-[1400px] space-y-5" aria-busy="true" aria-label="Loading learning tracker">
    <div><div className="h-3 w-32 animate-pulse rounded bg-surface-raised" /><div className="mt-3 h-8 w-56 animate-pulse rounded bg-surface-raised" /><div className="mt-2 h-4 w-full max-w-lg animate-pulse rounded bg-surface-raised" /></div>
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">{Array.from({ length: 5 }, (_, index) => <div key={index} className="h-24 animate-pulse rounded-xl border border-border bg-surface" />)}</div>
    <p role="status" className="text-xs text-text-muted">{t("Loading your topics and progress…")}</p>
  </div>

  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mx-auto flex max-w-[1400px] flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">{t("Learning workspace")}</p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-text-primary sm:text-3xl">{t("Learning Tracker")}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary">{t("Track your learning progress, manage your study activity and understand what you should learn next.")}</p>
        </div>
        {continueTopic && <Link to={`/learning-tracker/${continueTopic.id}`} className="inline-flex h-10 items-center gap-2 rounded-md bg-gradient-accent px-4 text-sm font-medium text-on-accent transition-opacity hover:opacity-90"><Play size={15} />{t("Continue learning")}<ArrowRight size={14} /></Link>}
      </header>

      <section aria-label="Learning overview" className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        <Metric icon={BookOpenCheck} label="Completed topics" value={`${completed} / ${total}`} detail="Marked complete" />
        <Metric icon={Play} label="In progress" value={inProgress} detail="Pick up where you left off" />
        <Metric icon={Clock3} label="Study time" value={`${totalHours}h`} detail="Estimated lessons + logged sessions" />
        <Metric icon={Flame} label="Current streak" value={`${stats?.current_streak ?? 0} days`} detail="Consecutive study days" />
        <Card className="col-span-2 p-4 md:col-span-1">
          <div className="flex items-center justify-between gap-2"><span className="text-xs font-medium text-text-secondary">{t("Overall completion")}</span><TrendingUp size={15} className="text-accent" /></div>
          <p className="mt-2 font-mono-tabular text-2xl font-semibold text-text-primary">{completion}%</p>
          <Progress value={completion} className="mt-3" />
          <p className="mt-2 text-[11px] text-text-muted">{t("Based on completed topics")}</p>
        </Card>
      </section>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.75fr)]">
        <Card>
          <CardHeader><CardTitle>{t("Progress by subject")}</CardTitle><p className="text-xs text-text-muted">{t("Choose a subject to filter the topic list below.")}</p></CardHeader>
          <CardContent><CategoryStats topics={topics} activeCategory={filters.category} onSelect={(id: CategoryId | '') => setFilters((current) => ({ ...current, category: id }))} /></CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>{t("Recommended next steps")}</CardTitle><p className="text-xs text-text-muted">{t("Start with the work already underway, then follow priority.")}</p></CardHeader>
          <CardContent>
            {nextTopics.length ? <ol className="space-y-1">{nextTopics.map((topic, index) => <li key={topic.id}>
              <Link to={`/learning-tracker/${topic.id}`} className="flex gap-3 rounded-lg p-2.5 transition-colors hover:bg-surface-hover">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border text-[11px] font-semibold text-text-muted">{index + 1}</span>
                <span className="min-w-0"><span className="block truncate text-sm font-medium text-text-primary">{topic.title}</span><span className="mt-0.5 block text-[11px] text-text-muted">{topic.status === 'in-progress' ? 'Continue your active topic' : topic.priority === 'high' ? 'High priority foundation' : 'Next incomplete topic'} · {topic.estimatedHours}h</span></span>
              </Link>
            </li>)}</ol> : <Empty message="All topics are complete. Explore a learning path to keep building skills." action="Explore paths" to="/learning-paths" />}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>{t("Weekly learning activity")}</CardTitle><p className="text-xs text-text-muted">{t("Recorded focus sessions and estimated time for lessons completed in each week.")}</p></CardHeader>
        <CardContent><HoursPerWeekChart data={weekData} /></CardContent>
      </Card>

      <section aria-labelledby="topic-list-title" className="flex flex-col gap-3">
        <div className="flex flex-wrap items-end justify-between gap-3"><div><h2 id="topic-list-title" className="font-display text-lg font-semibold text-text-primary">{t("All topics")}</h2><p className="mt-1 text-xs text-text-muted">{t("Search, filter, sort or update a topic’s status. Open a topic to study its lesson.")}</p></div><span className="rounded-full border border-border px-2.5 py-1 text-xs text-text-secondary">{filtered.length} {t("of")}{' '}{total} {t("topics")}</span></div>
        <FilterBar filters={filters} onChange={setFilters} />
        {isLoading ? <Card className="p-8 text-center text-sm text-text-muted" role="status">{t("Loading your topics…")}</Card> : topics.length === 0 ? <Empty message="Your topic list is ready when you begin learning." action="Explore learning paths" to="/learning-paths" /> : <TopicTable topics={filtered} sorting={sorting} onSortingChange={setSorting} onToggleStatus={handleToggleStatus} />}
      </section>
    </motion.div>
  )
}

function Metric({ icon: Icon, label, value, detail }: { icon: typeof BookOpenCheck; label: string; value: string | number; detail: string }) {
  return <Card className="p-4"><div className="flex items-center justify-between gap-2"><span className="text-xs font-medium text-text-secondary">{label}</span><Icon size={15} className="shrink-0 text-accent" /></div><p className="mt-2 truncate font-mono-tabular text-2xl font-semibold text-text-primary">{value}</p><p className="mt-1 text-[11px] leading-snug text-text-muted">{detail}</p></Card>
}

function Empty({ message, action, to }: { message: string; action: string; to: string }) {
  return <div className="rounded-xl border border-dashed border-border p-6 text-center"><Target size={18} className="mx-auto text-text-muted" /><p className="mx-auto mt-2 max-w-md text-sm text-text-secondary">{message}</p><Link to={to} className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline">{action}<ArrowRight size={12} /></Link></div>
}
