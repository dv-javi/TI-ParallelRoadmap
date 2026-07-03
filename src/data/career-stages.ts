import type { CareerStage } from '@/types'

export interface CareerStageConfig {
  id: CareerStage
  label: string
  shortLabel: string
  description: string
}

/** Order matters — rendered left-to-right on the Dashboard's Career Path Rail. */
export const CAREER_STAGES: CareerStageConfig[] = [
  { id: 'web-developer', label: 'Web Developer', shortLabel: 'Web Dev', description: 'Where the journey starts.' },
  { id: 'it-support', label: 'IT Support', shortLabel: 'IT Support', description: 'Helpdesk, troubleshooting, fundamentals.' },
  { id: 'system-administrator', label: 'System Administrator', shortLabel: 'SysAdmin', description: 'Servers, AD, infrastructure.' },
  { id: 'cloud-engineer', label: 'Cloud Engineer', shortLabel: 'Cloud', description: 'Azure, AWS, cloud-native systems.' },
  { id: 'devops-engineer', label: 'DevOps Engineer', shortLabel: 'DevOps', description: 'Automation, CI/CD, containers at scale.' },
]
