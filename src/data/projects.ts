import type { Project } from '@/types'

/**
 * Starter project catalogue. Full Projects page UI ships in a later phase —
 * for now this powers the Dashboard "Projects" stat and chart.
 */
export const PROJECTS: Project[] = [
  { id: 'proj-ad-lab', name: 'Active Directory Lab', description: 'Fictitious 30-user company built end-to-end: AD, DNS, DHCP, GPO.', githubUrl: null, technologies: ['Windows Server', 'Active Directory'], difficulty: 'intermediate', hours: 12, notes: 'Full infrastructure.', status: 'completed', topicIds: ['active-directory', 'windows-server', 'dns', 'dhcp'] },
  { id: 'proj-fictional-company', name: 'Fictional IT Department', description: 'Simulated company network with users, groups and shared resources.', githubUrl: null, technologies: ['Active Directory', 'DNS', 'DHCP', 'GPO'], difficulty: 'intermediate', hours: 10, notes: '', status: 'not-started', topicIds: ['active-directory'] },
  { id: 'proj-ubuntu-server', name: 'Ubuntu Web Server', technologies: ['Linux', 'SSH', 'Nginx'], description: 'Basic web server hardened and exposed over SSH.', githubUrl: null, difficulty: 'beginner', hours: 5, notes: 'Basic web server.', status: 'not-started', topicIds: ['linux-fundamentals', 'ssh'] },
  { id: 'proj-dockerize-react', name: 'Dockerize a React App', description: 'Containerize and deploy a React app behind Nginx.', githubUrl: null, technologies: ['Docker', 'Nginx'], difficulty: 'intermediate', hours: 4, notes: 'Deployed with Docker.', status: 'not-started', topicIds: ['docker'] },
  { id: 'proj-automation-scripts', name: 'IT Automation Scripts', description: 'PowerShell/Bash scripts for repetitive sysadmin tasks.', githubUrl: null, technologies: ['PowerShell', 'Bash'], difficulty: 'intermediate', hours: 6, notes: 'Automating common tasks.', status: 'not-started', topicIds: ['powershell', 'bash'] },
  { id: 'proj-home-network', name: 'Home Lab Network Redesign', description: 'Subnetted home lab with VLANs and a pfSense firewall.', githubUrl: null, technologies: ['Networking', 'Subnetting', 'Firewalls'], difficulty: 'intermediate', hours: 8, notes: '', status: 'not-started', topicIds: ['subnetting', 'firewalls'] },
  { id: 'proj-k8s-cluster', name: 'Local Kubernetes Cluster', description: 'Multi-node k3s cluster running a sample microservice app.', githubUrl: null, technologies: ['Kubernetes', 'Docker'], difficulty: 'advanced', hours: 12, notes: '', status: 'not-started', topicIds: ['kubernetes', 'docker'] },
  { id: 'proj-azure-portfolio', name: 'Azure-Hosted Portfolio', description: 'Static site deployed to Azure Static Web Apps with custom domain.', githubUrl: null, technologies: ['Azure'], difficulty: 'beginner', hours: 4, notes: '', status: 'not-started', topicIds: ['azure'] },
  { id: 'proj-aws-three-tier', name: 'AWS Three-Tier App', description: 'VPC, EC2, RDS three-tier deployment with IAM least-privilege roles.', githubUrl: null, technologies: ['AWS', 'IAM'], difficulty: 'advanced', hours: 14, notes: '', status: 'not-started', topicIds: ['aws', 'iam'] },
  { id: 'proj-cicd-pipeline', name: 'CI/CD Pipeline', description: 'GitHub Actions pipeline that builds, tests and deploys on push.', githubUrl: null, technologies: ['GitHub', 'Docker'], difficulty: 'advanced', hours: 8, notes: '', status: 'not-started', topicIds: ['git', 'github', 'docker'] },
]
