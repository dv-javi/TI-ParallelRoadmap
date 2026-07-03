import type { JobStatus } from './common'

export type WorkMode = 'remote' | 'hybrid' | 'office'

export interface JobApplication {
  id: string
  company: string
  position: string
  salary: string | null
  country: string
  workMode: WorkMode
  status: JobStatus
  applicationDate: string | null
  interviewDate: string | null
  followUpDate: string | null
  notes: string
  interviewNotes: string
  link: string | null
  linkedinUrl: string | null
  cvVersion: string | null
}
