import type { Difficulty, ItemStatus } from './common'

export interface Lab {
  id: string
  name: string
  technology: string
  difficulty: Difficulty
  estimatedHours: number
  notes: string
  projectId: string | null
  status: ItemStatus
}
