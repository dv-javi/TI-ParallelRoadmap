/** Difficulty rating used by topics, labs and projects. */
export type Difficulty = 'beginner' | 'intermediate' | 'advanced'

/** Priority used to drive sorting/filtering in the Learning Tracker. */
export type Priority = 'low' | 'medium' | 'high'

/** Lifecycle status for a Topic / Lab / Project. */
export type ItemStatus = 'not-started' | 'in-progress' | 'completed'

/** Application status for the Job Tracker pipeline. */
export type JobStatus =
  | 'wishlist'
  | 'applied'
  | 'interview'
  | 'technical-interview'
  | 'offer'
  | 'rejected'
  | 'accepted'

/** The five milestones of the career path shown on the Dashboard rail. */
export type CareerStage =
  | 'web-developer'
  | 'it-support'
  | 'system-administrator'
  | 'cloud-engineer'
  | 'devops-engineer'

export interface ResourceLink {
  id: string
  label: string
  url: string
  type: 'documentation' | 'video' | 'course' | 'article' | 'tool'
}

export interface ChecklistItem {
  id: string
  label: string
  done: boolean
}

export type PomodoroMode = 'work' | 'short-break' | 'long-break'

export interface PomodoroSession {
  id: string
  date: string         // YYYY-MM-DD
  durationMinutes: number
  topicId: string | null
}
