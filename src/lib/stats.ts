import { CATEGORIES, type CategoryId } from '@/types'
import type { Topic, Lab, Project, Certification, JobApplication, PomodoroSession } from '@/types'

export function percent(done: number, total: number) {
  if (total === 0) return 0
  return Math.round((done / total) * 100)
}

export function countCompleted<T extends { status: string }>(items: T[]) {
  return items.filter((i) => i.status === 'completed').length
}

function isoWeekKey(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00')
  const target = new Date(date.valueOf())
  const dayNr = (date.getDay() + 6) % 7
  target.setDate(target.getDate() - dayNr + 3)
  const firstThursday = new Date(target.getFullYear(), 0, 4)
  const week = 1 + Math.round(((target.getTime() - firstThursday.getTime()) / 86400000 - 3 + ((firstThursday.getDay() + 6) % 7)) / 7)
  return `${target.getFullYear()}-W${String(week).padStart(2, '0')}`
}

export interface WeekPoint { week: string; hours: number }

export function hoursPerWeek(topics: Topic[], sessions: PomodoroSession[], weeks = 8): WeekPoint[] {
  const buckets = new Map<string, number>()
  const now = new Date()
  const keys: string[] = []
  for (let i = weeks - 1; i >= 0; i--) {
    const d = new Date(now); d.setDate(d.getDate() - i * 7)
    const key = isoWeekKey(d.toISOString().slice(0, 10))
    keys.push(key); buckets.set(key, 0)
  }
  for (const t of topics) {
    if (t.status === 'completed' && t.completedAt) {
      const key = isoWeekKey(t.completedAt)
      if (buckets.has(key)) buckets.set(key, (buckets.get(key) ?? 0) + t.estimatedHours)
    }
  }
  for (const s of sessions) {
    const key = isoWeekKey(s.date)
    if (buckets.has(key)) buckets.set(key, (buckets.get(key) ?? 0) + s.durationMinutes / 60)
  }
  return keys.map((week) => ({ week: week.split('-W')[1], hours: Math.round((buckets.get(week) ?? 0) * 10) / 10 }))
}

export interface CategoryCompletionPoint { category: CategoryId; label: string; completed: number; total: number; percent: number }

export function categoryCompletion(topics: Topic[]): CategoryCompletionPoint[] {
  return (Object.keys(CATEGORIES) as CategoryId[]).map((id) => {
    const inCategory = topics.filter((t) => t.category === id)
    const completed = inCategory.filter((t) => t.status === 'completed').length
    return { category: id, label: CATEGORIES[id].label, completed, total: inCategory.length, percent: percent(completed, inCategory.length) }
  })
}

export interface LearningProgressPoint { date: string; cumulative: number }

export function learningProgressOverTime(topics: Topic[]): LearningProgressPoint[] {
  const completed = topics.filter((t) => t.status === 'completed' && t.completedAt)
    .sort((a, b) => (a.completedAt! < b.completedAt! ? -1 : 1))
  let running = 0
  return completed.map((t) => ({ date: t.completedAt as string, cumulative: ++running }))
}

export function upcomingTopics(topics: Topic[], take = 5): Topic[] {
  const w = { high: 0, medium: 1, low: 2 } as const
  return topics.filter((t) => t.status !== 'completed')
    .sort((a, b) => {
      const byStatus = a.status === 'in-progress' ? -1 : b.status === 'in-progress' ? 1 : 0
      return byStatus !== 0 ? byStatus : w[a.priority] - w[b.priority]
    }).slice(0, take)
}

export function currentStreak(activityLog: string[]): number {
  const set = new Set(activityLog)
  let streak = 0
  const cursor = new Date()
  if (!set.has(cursor.toISOString().slice(0, 10))) cursor.setDate(cursor.getDate() - 1)
  while (set.has(cursor.toISOString().slice(0, 10))) {
    streak++; cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

export function longestStreak(activityLog: string[]): number {
  if (!activityLog.length) return 0
  const sorted = [...activityLog].sort()
  let longest = 1, current = 1
  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1]), cur = new Date(sorted[i])
    const diff = (cur.getTime() - prev.getTime()) / 86400000
    if (diff === 1) { current++; longest = Math.max(longest, current) } else current = 1
  }
  return longest
}

export function totalPomodoroHours(sessions: PomodoroSession[]): number {
  return Math.round(sessions.reduce((sum, s) => sum + s.durationMinutes, 0) / 60 * 10) / 10
}

export function hoursStudiedThisMonth(topics: Topic[], sessions: PomodoroSession[]): number {
  const now = new Date()
  const topicHours = topics.filter((t) => {
    if (t.status !== 'completed' || !t.completedAt) return false
    const d = new Date(t.completedAt)
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
  }).reduce((sum, t) => sum + t.estimatedHours, 0)

  const pomHours = sessions.filter((s) => {
    const d = new Date(s.date)
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
  }).reduce((sum, s) => sum + s.durationMinutes / 60, 0)

  return Math.round((topicHours + pomHours) * 10) / 10
}

export function applicationsSentThisMonth(jobs: JobApplication[]): number {
  const now = new Date()
  return jobs.filter((j) => {
    if (!j.applicationDate) return false
    const d = new Date(j.applicationDate)
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
  }).length
}

export function calculateXP(topics: Topic[], labs: Lab[], projects: Project[], certifications: Certification[], sessions: PomodoroSession[]): number {
  return (
    topics.filter((t) => t.status === 'completed').length * 20 +
    labs.filter((l) => l.status === 'completed').length * 35 +
    projects.filter((p) => p.status === 'completed').length * 80 +
    certifications.filter((c) => c.status === 'passed').length * 250 +
    Math.floor(sessions.reduce((sum, s) => sum + s.durationMinutes, 0) / 25)   // 1 XP per Pomodoro
  )
}

export function levelFromXP(xp: number) {
  let level = 1, remaining = xp, threshold = 150
  while (remaining >= threshold) { remaining -= threshold; level++; threshold = 150 + level * 30 }
  return { level, xpIntoLevel: remaining, xpForNextLevel: threshold }
}

export function activeCareerStageIndex(overallProgress: number): number {
  if (overallProgress >= 75) return 4
  if (overallProgress >= 50) return 3
  if (overallProgress >= 25) return 2
  if (overallProgress > 0) return 1
  return 0
}
