import type { Certification } from '@/types'

export const CERTIFICATIONS: Certification[] = [
  { id: 'cert-comptia-a-plus', name: 'CompTIA A+', provider: 'CompTIA', status: 'not-started', progress: 15, topicIds: ['hardware-fundamentals', 'windows-10-11', 'troubleshooting'], estimatedStudyHours: 80, targetDate: '2025-09-30', resources: [], practiceExams: [], notes: '' },
  { id: 'cert-comptia-network-plus', name: 'CompTIA Network+', provider: 'CompTIA', status: 'not-started', progress: 8, topicIds: ['networking-basics', 'subnetting', 'routing', 'switching'], estimatedStudyHours: 70, targetDate: '2026-03-31', resources: [], practiceExams: [], notes: '' },
  { id: 'cert-security-plus', name: 'CompTIA Security+', provider: 'CompTIA', status: 'not-started', progress: 0, topicIds: ['security-fundamentals', 'mfa', 'siem'], estimatedStudyHours: 90, targetDate: '2026-12-31', resources: [], practiceExams: [], notes: '' },
  { id: 'cert-linux-essentials', name: 'Linux Essentials', provider: 'Linux Professional Institute', status: 'not-started', progress: 5, topicIds: ['linux-fundamentals', 'bash'], estimatedStudyHours: 40, targetDate: '2025-10-31', resources: [], practiceExams: [], notes: '' },
  { id: 'cert-az-900', name: 'AZ-900: Azure Fundamentals', provider: 'Microsoft', status: 'not-started', progress: 0, topicIds: ['azure'], estimatedStudyHours: 25, targetDate: '2026-06-30', resources: [], practiceExams: [], notes: '' },
  { id: 'cert-az-104', name: 'AZ-104: Azure Administrator', provider: 'Microsoft', status: 'not-started', progress: 0, topicIds: ['azure', 'azure-ad', 'cloud-networking'], estimatedStudyHours: 80, targetDate: '2027-03-31', resources: [], practiceExams: [], notes: '' },
  { id: 'cert-aws-cloud-practitioner', name: 'AWS Cloud Practitioner', provider: 'AWS', status: 'not-started', progress: 0, topicIds: ['aws'], estimatedStudyHours: 30, targetDate: '2026-09-30', resources: [], practiceExams: [], notes: '' },
  { id: 'cert-aws-solutions-architect', name: 'AWS Solutions Architect Associate', provider: 'AWS', status: 'not-started', progress: 0, topicIds: ['aws', 'iam', 'cloud-networking'], estimatedStudyHours: 100, targetDate: '2027-12-31', resources: [], practiceExams: [], notes: '' },
]
