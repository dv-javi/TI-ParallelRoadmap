import type { Lab } from '@/types'
/** Starter lab catalogue — all begin not-started so the dashboard opens with 0 completed. */
export const LABS: Lab[] = [
  { id: 'lab-windows-server-install', name: 'Install Windows Server', technology: 'Windows Server', difficulty: 'beginner', estimatedHours: 2, notes: '', projectId: 'proj-ad-lab', status: 'not-started' },
  { id: 'lab-ad-domain', name: 'Create a Domain in Active Directory', technology: 'Active Directory', difficulty: 'intermediate', estimatedHours: 3, notes: '', projectId: 'proj-ad-lab', status: 'not-started' },
  { id: 'lab-dns-server', name: 'Configure a DNS Server', technology: 'Windows Server', difficulty: 'intermediate', estimatedHours: 1, notes: '', projectId: 'proj-ad-lab', status: 'not-started' },
  { id: 'lab-dhcp', name: 'Configure DHCP', technology: 'Windows Server', difficulty: 'intermediate', estimatedHours: 1, notes: '', projectId: 'proj-ad-lab', status: 'not-started' },
  { id: 'lab-vpn-windows', name: 'Set Up a VPN on Windows', technology: 'Windows Server', difficulty: 'advanced', estimatedHours: 2, notes: '', projectId: null, status: 'not-started' },
  { id: 'lab-shared-folders', name: 'Share Folders & Permissions', technology: 'Windows Server', difficulty: 'intermediate', estimatedHours: 1, notes: '', projectId: 'proj-ad-lab', status: 'not-started' },
  { id: 'lab-gpo-basics', name: 'GPO: Basic Policies', technology: 'Active Directory', difficulty: 'advanced', estimatedHours: 2, notes: '', projectId: 'proj-ad-lab', status: 'not-started' },
  { id: 'lab-docker-deploy', name: 'Dockerize a React App', technology: 'Docker', difficulty: 'intermediate', estimatedHours: 2, notes: '', projectId: 'proj-dockerize-react', status: 'not-started' },
]
