import type { ResourceLink } from './common'

export type CertificationStatus = 'not-started' | 'studying' | 'scheduled' | 'passed'

export interface Certification {
  id: string
  name: string
  provider: string
  status: CertificationStatus
  progress: number // 0-100
  topicIds: string[]
  estimatedStudyHours: number
  targetDate: string | null
  resources: ResourceLink[]
  practiceExams: { id: string; name: string; bestScore: number | null }[]
  notes: string
}
