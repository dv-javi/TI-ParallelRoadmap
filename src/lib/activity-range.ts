import type { LearningProgressPoint } from '@/lib/stats'

export type ActivityRange = 'week' | 'month' | 'all'

export function filterLearningActivity(data: LearningProgressPoint[], range: ActivityRange, now = new Date()) {
  if (range === 'all') return data
  const cutoff = new Date(now)
  cutoff.setHours(0, 0, 0, 0)
  cutoff.setDate(cutoff.getDate() - (range === 'week' ? 6 : 29))
  return data.filter((point) => new Date(`${point.date}T00:00:00`) >= cutoff)
    .map((point, index) => ({ ...point, cumulative: index + 1 }))
}
