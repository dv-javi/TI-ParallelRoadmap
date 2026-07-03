import type { Difficulty, ItemStatus } from './common'

export interface Project {
  id: string
  name: string
  description: string
  githubUrl: string | null
  technologies: string[]
  difficulty: Difficulty
  hours: number
  notes: string
  status: ItemStatus
  topicIds: string[]
}
