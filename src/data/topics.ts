/**
 * TOPICS SEED — all 62 topics start with zero progress.
 * Notes, statuses and dates are intentionally blank so the app
 * opens fresh for every new user.  The demo/completed values that
 * were here before produced fake dashboard stats and have been removed.
 */
import type { TopicSeed } from '@/types'
import { createTopic } from './topic-factory'
import { TOPIC_DETAILS } from './topic-details'
import { TOPIC_DETAILS_2 } from './topic-details-2'
import { TOPIC_DETAILS_3 } from './topic-details-3'
import { TOPIC_DETAILS_4 } from './topic-details-4'

const ALL_TOPIC_DETAILS = { ...TOPIC_DETAILS, ...TOPIC_DETAILS_2, ...TOPIC_DETAILS_3, ...TOPIC_DETAILS_4 }

const seeds: TopicSeed[] = [
  // --------------------------------------------------------- Hardware
  { id: 'hardware-fundamentals', title: 'Hardware Fundamentals', category: 'hardware', difficulty: 'beginner', priority: 'high', estimatedHours: 3 },

  // ----------------------------------------------------- Operating Systems
  { id: 'windows-10-11', title: 'Install & Configure Windows 10/11', category: 'operating-systems', difficulty: 'beginner', priority: 'high', estimatedHours: 4 },
  { id: 'linux-fundamentals', title: 'Linux Fundamentals', category: 'operating-systems', difficulty: 'beginner', priority: 'high', estimatedHours: 6 },
  { id: 'macos-fundamentals', title: 'macOS Fundamentals', category: 'operating-systems', difficulty: 'beginner', priority: 'medium', estimatedHours: 3 },

  // --------------------------------------------------------- Networking
  { id: 'networking-basics', title: 'Networking Basics', category: 'networking', difficulty: 'beginner', priority: 'high', estimatedHours: 4 },
  { id: 'tcp-ip', title: 'TCP/IP', category: 'networking', difficulty: 'beginner', priority: 'high', estimatedHours: 3 },
  { id: 'osi-model', title: 'OSI Model', category: 'networking', difficulty: 'beginner', priority: 'high', estimatedHours: 2 },
  { id: 'ipv4', title: 'IPv4 Addressing', category: 'networking', difficulty: 'beginner', priority: 'high', estimatedHours: 2 },
  { id: 'ipv6', title: 'IPv6 Addressing', category: 'networking', difficulty: 'intermediate', priority: 'medium', estimatedHours: 2 },
  { id: 'subnetting', title: 'Subnetting', category: 'networking', difficulty: 'intermediate', priority: 'high', estimatedHours: 4 },
  { id: 'dns', title: 'DNS', category: 'networking', difficulty: 'beginner', priority: 'high', estimatedHours: 2 },
  { id: 'dhcp', title: 'DHCP', category: 'networking', difficulty: 'beginner', priority: 'high', estimatedHours: 2 },
  { id: 'vpn', title: 'VPN', category: 'networking', difficulty: 'intermediate', priority: 'high', estimatedHours: 4 },
  { id: 'nat', title: 'NAT', category: 'networking', difficulty: 'intermediate', priority: 'medium', estimatedHours: 2 },
  { id: 'firewalls', title: 'Firewalls', category: 'networking', difficulty: 'intermediate', priority: 'high', estimatedHours: 3 },
  { id: 'routing', title: 'Routing', category: 'networking', difficulty: 'intermediate', priority: 'medium', estimatedHours: 3 },
  { id: 'switching', title: 'Switching', category: 'networking', difficulty: 'intermediate', priority: 'medium', estimatedHours: 3 },
  { id: 'ssh', title: 'SSH', category: 'networking', difficulty: 'beginner', priority: 'high', estimatedHours: 2 },

  // ---------------------------------------------------------- Scripting
  { id: 'powershell', title: 'PowerShell', category: 'scripting', difficulty: 'intermediate', priority: 'high', estimatedHours: 6 },
  { id: 'bash', title: 'Bash', category: 'scripting', difficulty: 'intermediate', priority: 'high', estimatedHours: 6 },
  { id: 'python', title: 'Python for Automation', category: 'scripting', difficulty: 'intermediate', priority: 'medium', estimatedHours: 8 },
  { id: 'automation', title: 'IT Automation Concepts', category: 'scripting', difficulty: 'intermediate', priority: 'medium', estimatedHours: 4 },
  { id: 'cron-scheduler', title: 'Cron & Task Scheduler', category: 'scripting', difficulty: 'beginner', priority: 'low', estimatedHours: 2 },

  // ------------------------------------------------------- Windows Server
  { id: 'windows-server', title: 'Windows Server', category: 'windows-server', difficulty: 'intermediate', priority: 'high', estimatedHours: 8 },
  { id: 'active-directory', title: 'Active Directory', category: 'windows-server', difficulty: 'intermediate', priority: 'high', estimatedHours: 8 },
  { id: 'group-policy', title: 'Group Policy', category: 'windows-server', difficulty: 'intermediate', priority: 'medium', estimatedHours: 4 },
  { id: 'microsoft-365', title: 'Microsoft 365 (Admin)', category: 'windows-server', difficulty: 'beginner', priority: 'medium', estimatedHours: 4 },
  { id: 'exchange', title: 'Exchange Online', category: 'windows-server', difficulty: 'intermediate', priority: 'low', estimatedHours: 4 },
  { id: 'sharepoint', title: 'SharePoint', category: 'windows-server', difficulty: 'intermediate', priority: 'low', estimatedHours: 3 },
  { id: 'onedrive', title: 'OneDrive', category: 'windows-server', difficulty: 'beginner', priority: 'low', estimatedHours: 1 },
  { id: 'azure-ad', title: 'Azure AD / Entra ID', category: 'windows-server', difficulty: 'intermediate', priority: 'medium', estimatedHours: 4 },

  // ------------------------------------------------------ Virtualization
  { id: 'virtualization-fundamentals', title: 'Virtualization Fundamentals', category: 'virtualization', difficulty: 'beginner', priority: 'high', estimatedHours: 3 },
  { id: 'hyper-v', title: 'Hyper-V', category: 'virtualization', difficulty: 'intermediate', priority: 'medium', estimatedHours: 4 },
  { id: 'virtualbox', title: 'VirtualBox', category: 'virtualization', difficulty: 'beginner', priority: 'medium', estimatedHours: 2 },
  { id: 'vmware', title: 'VMware', category: 'virtualization', difficulty: 'intermediate', priority: 'medium', estimatedHours: 4 },
  { id: 'docker', title: 'Docker', category: 'virtualization', difficulty: 'intermediate', priority: 'high', estimatedHours: 6 },
  { id: 'docker-compose', title: 'Docker Compose', category: 'virtualization', difficulty: 'intermediate', priority: 'medium', estimatedHours: 3 },
  { id: 'kubernetes', title: 'Kubernetes', category: 'virtualization', difficulty: 'advanced', priority: 'high', estimatedHours: 10 },

  // ---------------------------------------------------------------- Tools
  { id: 'git', title: 'Git', category: 'tools', difficulty: 'beginner', priority: 'high', estimatedHours: 4 },
  { id: 'github', title: 'GitHub', category: 'tools', difficulty: 'beginner', priority: 'high', estimatedHours: 3 },
  { id: 'itil', title: 'ITIL Foundations', category: 'tools', difficulty: 'intermediate', priority: 'medium', estimatedHours: 6 },
  { id: 'servicenow', title: 'ServiceNow', category: 'tools', difficulty: 'beginner', priority: 'low', estimatedHours: 3 },
  { id: 'jira', title: 'Jira', category: 'tools', difficulty: 'beginner', priority: 'low', estimatedHours: 2 },
  { id: 'zendesk', title: 'Zendesk', category: 'tools', difficulty: 'beginner', priority: 'low', estimatedHours: 2 },

  // --------------------------------------------------------------- Cloud
  { id: 'azure', title: 'Microsoft Azure', category: 'cloud', difficulty: 'intermediate', priority: 'high', estimatedHours: 10 },
  { id: 'aws', title: 'AWS', category: 'cloud', difficulty: 'intermediate', priority: 'high', estimatedHours: 10 },
  { id: 'iam', title: 'IAM (Identity & Access Mgmt)', category: 'cloud', difficulty: 'intermediate', priority: 'high', estimatedHours: 4 },
  { id: 'cloud-storage', title: 'Cloud Storage', category: 'cloud', difficulty: 'beginner', priority: 'medium', estimatedHours: 3 },
  { id: 'cloud-networking', title: 'Cloud Networking', category: 'cloud', difficulty: 'advanced', priority: 'high', estimatedHours: 6 },
  { id: 'cloud-cost-management', title: 'Cloud Cost Management', category: 'cloud', difficulty: 'intermediate', priority: 'low', estimatedHours: 2 },

  // ------------------------------------------------------------- Security
  { id: 'security-fundamentals', title: 'Security Fundamentals', category: 'security', difficulty: 'beginner', priority: 'high', estimatedHours: 4 },
  { id: 'mfa', title: 'Multi-Factor Authentication', category: 'security', difficulty: 'beginner', priority: 'high', estimatedHours: 1 },
  { id: 'bitlocker', title: 'BitLocker', category: 'security', difficulty: 'beginner', priority: 'medium', estimatedHours: 1 },
  { id: 'siem', title: 'SIEM Concepts', category: 'security', difficulty: 'advanced', priority: 'medium', estimatedHours: 5 },
  { id: 'incident-management', title: 'Incident Management', category: 'security', difficulty: 'intermediate', priority: 'medium', estimatedHours: 3 },

  // ----------------------------------------------------------- Soft Skills
  { id: 'troubleshooting', title: 'Troubleshooting Methodology', category: 'soft-skills', difficulty: 'beginner', priority: 'high', estimatedHours: 3 },
  { id: 'communication', title: 'Communication Skills', category: 'soft-skills', difficulty: 'beginner', priority: 'medium', estimatedHours: 2 },
  { id: 'documentation', title: 'Technical Documentation', category: 'soft-skills', difficulty: 'beginner', priority: 'medium', estimatedHours: 2 },
  { id: 'soft-skills-general', title: 'Soft Skills for IT', category: 'soft-skills', difficulty: 'beginner', priority: 'medium', estimatedHours: 2 },
  { id: 'interview-preparation', title: 'Interview Preparation', category: 'soft-skills', difficulty: 'intermediate', priority: 'high', estimatedHours: 4 },
  { id: 'english-for-it', title: 'English for IT', category: 'soft-skills', difficulty: 'intermediate', priority: 'medium', estimatedHours: 6 },
  { id: 'resume-linkedin', title: 'Resume & LinkedIn Optimization', category: 'soft-skills', difficulty: 'beginner', priority: 'high', estimatedHours: 3 },
]

export const TOPICS = seeds.map((seed) => {
  const base = createTopic(seed)
  const detail = ALL_TOPIC_DETAILS[seed.id]
  return detail ? { ...base, ...detail } : base
})

export const TOPICS_BY_ID = Object.fromEntries(TOPICS.map((t) => [t.id, t]))
