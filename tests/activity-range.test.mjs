import test from 'node:test'
import assert from 'node:assert/strict'
import { filterLearningActivity } from '../src/lib/activity-range.ts'

const points = [
  { date: '2026-10-15', cumulative: 1 },
  { date: '2026-11-01', cumulative: 2 },
  { date: '2026-11-15', cumulative: 3 },
  { date: '2026-11-19', cumulative: 4 },
]
const today = new Date('2026-11-19T12:00:00')

test('learning activity ranges keep only in-period completions and reset visible counts', () => {
  assert.deepEqual(filterLearningActivity(points, 'week', today), [
    { date: '2026-11-15', cumulative: 1 },
    { date: '2026-11-19', cumulative: 2 },
  ])
  assert.deepEqual(filterLearningActivity(points, 'month', today).map((point) => point.date), [
    '2026-11-01', '2026-11-15', '2026-11-19',
  ])
  assert.deepEqual(filterLearningActivity(points, 'all', today), points)
})
