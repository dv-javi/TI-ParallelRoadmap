import {
  TrendingUp, BookOpenCheck, FlaskConical, FolderKanban, Award,
  Clock, Send, Flame, Sparkles, Trophy, Zap, BarChart3, AlertCircle,
  Target, Calendar, Hourglass, GraduationCap,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  useUserStats, useTopics,
  usePomodoroSessions,
} from '@/lib/data-hooks'
import { ROADMAP_META } from '@/data/roadmap-meta'
import { StatCard } from '@/components/dashboard/StatCard'
import { CareerPathRail } from '@/components/dashboard/CareerPathRail'
import { QuickNav } from '@/components/dashboard/QuickNav'
import { UpcomingTopics } from '@/components/dashboard/UpcomingTopics'
import {
  CategoryCompletionChart, HoursPerWeekChart, LearningProgressChart,
} from '@/components/dashboard/charts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { levelFromXP, categoryCompletion, upcomingTopics, hoursPerWeek, learningProgressOverTime } from '@/lib/stats'
import { activeCareerStageIndex } from '@/lib/stats'
import type { Topic } from '@/types'

function percent(a: number, b: number) { return b === 0 ? 0 : Math.round((a / b) * 100) }

export function Dashboard() {
  const { data: stats, isLoading } = useUserStats()
  const { data: topics = [] } = useTopics()
  const { data: sessions = [] } = usePomodoroSessions()
  // Derived client-side values
  const xp        = stats?.total_xp ?? 0
  const lvl       = levelFromXP(xp)
  const topicsCompleted = stats?.topics_completed ?? 0
  const topicsTotal     = stats?.topics_total ?? 0
  const overallPct = percent(topicsCompleted, topicsTotal)

  // Auto-advance career rail based on progress
  const computedStage = activeCareerStageIndex(overallPct)

  const catCompletion = categoryCompletion(topics as Topic[])
  const mostStudied   = [...catCompletion].sort((a, b) => b.completed - a.completed)[0]
  const weakest       = catCompletion.filter((c) => c.total > 0).sort((a, b) => a.percent - b.percent)[0]
  const lastCompleted = [...(topics as Topic[])]
    .filter((t) => t.completedAt)
    .sort((a, b) => (a.completedAt! > b.completedAt! ? -1 : 1))[0]
  const nextUp        = upcomingTopics(topics as Topic[], 5)

  // Session shape adaptor (DB uses snake_case)
  const sessionsMapped = sessions.map((s: any) => ({
    id: s.id, date: s.date, durationMinutes: s.duration_minutes, topicId: s.topic_id,
  }))

  const hoursWeekData   = hoursPerWeek(topics as Topic[], sessionsMapped)
  const progressData    = learningProgressOverTime(topics as Topic[])

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="flex gap-1">
            {[0,1,2].map((i) => (
              <span key={i} className="h-2 w-2 animate-bounce rounded-full bg-accent"
                style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </div>
          <p className="text-xs text-text-muted">Loading your roadmap…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto flex max-w-[1400px] flex-col gap-6">
      {/* Page header */}
      <div>
        <h1 className="font-display text-2xl font-semibold text-text-primary">{ROADMAP_META.title}</h1>
        <p className="mt-1 text-sm text-text-secondary">{ROADMAP_META.subtitle}</p>
      </div>

      {/* Meta bar */}
      <div className="grid grid-cols-1 gap-3 rounded-xl border border-border bg-surface p-4 sm:grid-cols-3">
        <MetaItem icon={Calendar}  label="Started"            value={formatDate(ROADMAP_META.startDate)} />
        <MetaItem icon={Target}    label="Goal"               value={ROADMAP_META.goal} accent />
        <MetaItem icon={Hourglass} label="Estimated Duration" value={`${ROADMAP_META.estimatedDurationMonths} months`} />
      </div>

      {/* Primary stat cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        <StatCard icon={TrendingUp}    label="Overall Progress"   value={overallPct}          suffix="%" progress={overallPct} accentVar="var(--color-accent)"        delay={0}    />
        <StatCard icon={BookOpenCheck} label="Topics"             value={`${topicsCompleted}/${topicsTotal}`}                   sublabel="Completed" accentVar="var(--color-success)"       delay={0.03} />
        <StatCard icon={FlaskConical}  label="Labs"               value={`${stats?.labs_completed ?? 0}/${stats?.labs_total ?? 0}`}         sublabel="Completed" accentVar="var(--color-info)"          delay={0.06} />
        <StatCard icon={FolderKanban}  label="Projects"           value={`${stats?.projects_completed ?? 0}/${stats?.projects_total ?? 0}`}   sublabel="Completed" accentVar="var(--color-warning)"       delay={0.09} />
        <StatCard icon={Award}         label="Certifications"     value={`${stats?.certs_obtained ?? 0}/${stats?.certs_total ?? 0}`}          sublabel="Obtained"  accentVar="var(--color-accent-strong)" delay={0.12} />
        <StatCard icon={Clock}         label="Hours Studied"
          value={Math.round(((stats?.hours_studied_this_month ?? 0) + (stats?.pomodoro_minutes_this_month ?? 0) / 60) * 10) / 10}
          suffix="h" sublabel="This month" accentVar="var(--color-warning)" delay={0.15} />
        <StatCard icon={Send}          label="Applications"       value={stats?.applications_this_month ?? 0} sublabel="This month" accentVar="var(--color-info)"   delay={0.18} />
        <StatCard icon={Flame}         label="Streak"             value={stats?.current_streak ?? 0}    suffix=" days"             accentVar="var(--color-danger)"   delay={0.21} />
        <StatCard icon={Sparkles}      label="Learning XP"        value={xp}                             suffix=" XP" sublabel={`Level ${lvl.level}`} accentVar="var(--color-accent)" delay={0.24} />
      </div>

      {/* Career Path Rail */}
      <CareerPathRail activeStageIndex={computedStage} overallProgress={overallPct} />

      {/* Insight cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <InsightCard icon={Trophy}      label="Longest Streak"        value={`${stats?.longest_streak ?? 0} days`}  color="var(--color-warning)" />
        <InsightCard icon={Zap}         label="Pomodoro Hours"        value={`${Math.round((stats?.pomodoro_minutes_total ?? 0) / 60 * 10) / 10}h`} color="var(--color-success)" />
        <InsightCard icon={BarChart3}   label="Most Studied Category" value={mostStudied?.label   ?? '—'}            color="var(--color-accent)"  />
        <InsightCard icon={AlertCircle} label="Weakest Category"      value={weakest?.label       ?? '—'}            color="var(--color-danger)"  />
      </div>

      {/* Last completed + next recommended */}
      {(lastCompleted || nextUp.length > 0) && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {lastCompleted && (
            <div className="flex items-center gap-3 rounded-xl border border-success/20 bg-success-soft px-4 py-3">
              <Award size={16} className="shrink-0 text-success" />
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wide text-success/70">Last Completed</p>
                <p className="truncate text-sm font-medium text-text-primary">{lastCompleted.title}</p>
              </div>
            </div>
          )}
          {nextUp[0] && (
            <Link to={`/learning-tracker/${nextUp[0].id}`}
              className="flex items-center gap-3 rounded-xl border border-accent/20 bg-accent-soft px-4 py-3 transition-colors hover:border-accent/40">
              <Target size={16} className="shrink-0 text-accent-strong" />
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wide text-accent/70">Next Recommended</p>
                <p className="truncate text-sm font-medium text-text-primary">{nextUp[0].title}</p>
              </div>
            </Link>
          )}
        </div>
      )}

      {/* Quick nav */}
      <div>
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-text-muted">Quick Navigation</h2>
        <QuickNav />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Learning Progress</CardTitle></CardHeader>
          <CardContent><LearningProgressChart data={progressData} /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Hours per Week</CardTitle></CardHeader>
          <CardContent><HoursPerWeekChart data={hoursWeekData} /></CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader><CardTitle>Category Completion</CardTitle></CardHeader>
          <CardContent><CategoryCompletionChart data={catCompletion} /></CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-1.5"><GraduationCap size={14} />Upcoming Topics</CardTitle>
          </CardHeader>
          <CardContent><UpcomingTopics topics={nextUp} /></CardContent>
        </Card>
      </div>
    </div>
  )
}

function MetaItem({ icon: Icon, label, value, accent }: { icon: typeof Calendar; label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-raised text-text-muted"><Icon size={14} /></div>
      <div className="min-w-0">
        <p className="text-[11px] uppercase tracking-wide text-text-muted">{label}</p>
        <p className={`truncate text-sm font-medium ${accent ? 'text-accent-strong' : 'text-text-primary'}`}>{value}</p>
      </div>
    </div>
  )
}

function InsightCard({ icon: Icon, label, value, color }: { icon: typeof Trophy; label: string; value: string; color: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
        style={{ backgroundColor: `color-mix(in oklab, ${color} 14%, transparent)` }}>
        <Icon size={14} style={{ color }} />
      </div>
      <div className="min-w-0">
        <p className="text-[10px] uppercase tracking-wide text-text-muted">{label}</p>
        <p className="truncate text-sm font-semibold text-text-primary">{value}</p>
      </div>
    </motion.div>
  )
}

function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}
