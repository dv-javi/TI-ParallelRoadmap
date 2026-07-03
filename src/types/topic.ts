import type { ChecklistItem, Difficulty, ItemStatus, Priority, ResourceLink } from './common'
import type { CategoryId } from './category'

export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctIndex: number
  explanation?: string
}

/**
 * A single Learning Tracker entry. Structural fields (category, difficulty,
 * priority, status...) power the table/dashboard views. Detail fields
 * (theory, realExamples, quiz...) power the full topic page and are filled
 * in progressively — see /src/data/topics.ts for content status.
 */
export interface Topic {
  id: string
  title: string
  category: CategoryId
  difficulty: Difficulty
  priority: Priority
  estimatedHours: number
  status: ItemStatus
  startedAt: string | null
  completedAt: string | null
  notes: string
  labId: string | null
  relatedProjectId: string | null

  // Topic detail page content
  overview: string
  concepts: string[]
  theory: string
  realExamples: string[]
  interviewQuestions: string[]
  commands: string[]
  documentationLinks: ResourceLink[]
  videoLinks: ResourceLink[]
  courseLinks: ResourceLink[]
  checklist: ChecklistItem[]
  quiz: QuizQuestion[]
  practiceLinks: ResourceLink[]
  miniProjects: string[]
  commonMistakes: string[]
  nextTopics: string[]
}

/** Convenience type for seed data — detail fields default to empty in the factory. */
export type TopicSeed = Pick<
  Topic,
  'id' | 'title' | 'category' | 'difficulty' | 'priority' | 'estimatedHours'
> &
  Partial<Topic>
