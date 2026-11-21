import type { Topic } from '@/types'

/**
 * Additional TOPIC_DETAILS entries — Tools, Cloud, Security, and Soft Skills categories.
 * Merged into TOPIC_DETAILS in topic-details.ts via spread.
 */
export const TOPIC_DETAILS_4: Partial<Record<string, Partial<Topic>>> = {
  git: {
    overview: 'Git is the industry-standard distributed version control system, tracking changes to code and enabling collaboration across teams. Fluency in Git — branching, merging, resolving conflicts — is a baseline expectation for nearly every technical role, not just software developers.',
    checklist: [
      { id: 'c1', label: 'Understand the staging area, commits, and the working directory', done: false },
      { id: 'c2', label: 'Comfortable creating, switching, and merging branches', done: false },
      { id: 'c3', label: 'Can resolve a merge conflict manually', done: false },
      { id: 'c4', label: 'Know how to use git log, git diff, and git blame to investigate history', done: false },
      { id: 'c5', label: 'Understand rebase vs merge and when to use each', done: false },
    ],
    documentationLinks: [
      { id: 'progit', label: 'Pro Git Book (free, official)', url: 'https://git-scm.com/book/en/v2', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Learn Git Branching (interactive)', url: 'https://learngitbranching.js.org/', type: 'article' },
    ],
    miniProjects: [
      'Create a repo, make a feature branch, and practice a merge and a rebase separately',
      'Intentionally create and resolve a merge conflict between two branches',
      'Use git bisect to find which commit introduced a bug in a sample repo',
    ],
    interviewQuestions: [
      'What is the difference between git merge and git rebase?',
      'What happens during a merge conflict and how do you resolve one?',
      'What is the difference between git fetch and git pull?',
      'How would you undo a commit that has already been pushed?',
      'What is the purpose of a .gitignore file?',
    ],
    commonMistakes: [
      'Committing directly to main/master instead of working in feature branches',
      'Force-pushing to a shared branch, overwriting teammates\' work',
      'Writing vague commit messages like "fix" or "updates" instead of descriptive ones',
      'Committing secrets or large binary files that then remain in history permanently',
    ],
    nextTopics: ['github', 'bash'],
  },

  github: {
    overview: 'GitHub is the most widely used platform for hosting Git repositories, adding collaboration features like pull requests, issues, Actions (CI/CD), and project boards on top of Git. Nearly every hiring manager expects a GitHub profile as a portfolio and collaboration signal.',
    checklist: [
      { id: 'c1', label: 'Comfortable creating repos, pushing, and cloning via HTTPS/SSH', done: false },
      { id: 'c2', label: 'Can open, review, and merge a pull request', done: false },
      { id: 'c3', label: 'Understand GitHub Issues and basic project boards', done: false },
      { id: 'c4', label: 'Have set up a basic GitHub Actions workflow', done: false },
      { id: 'c5', label: 'Have a public profile with at least one well-documented project', done: false },
    ],
    documentationLinks: [
      { id: 'github-docs', label: 'GitHub Docs', url: 'https://docs.github.com/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'GitHub Skills (interactive courses)', url: 'https://skills.github.com/', type: 'course' },
    ],
    miniProjects: [
      'Publish a portfolio project with a well-written README and topic tags',
      'Open a pull request against your own repo, review it, and merge it',
      'Build a simple GitHub Actions workflow that runs tests on every push',
    ],
    interviewQuestions: [
      'What is the difference between a fork and a clone?',
      'What is a pull request and what is it used for?',
      'How would you contribute to an open-source project you don\'t have write access to?',
      'What is GitHub Actions and what is a basic use case?',
      'How do you handle a merge conflict that appears in a pull request?',
    ],
    commonMistakes: [
      'Leaving repos with no README, making projects unreadable to reviewers/recruiters',
      'Committing API keys or credentials to a public repository',
      'Merging pull requests without review, missing an opportunity to catch mistakes',
      'Force-pushing over a branch that others have already pulled',
    ],
    nextTopics: ['git', 'resume-linkedin'],
  },

  itil: {
    overview: 'ITIL (Information Technology Infrastructure Library) is a widely adopted framework of best practices for IT Service Management (ITSM) — incident, problem, change, and service request management. Many enterprises expect ITIL familiarity (or certification) for IT Support and Service Desk roles.',
    checklist: [
      { id: 'c1', label: 'Understand the difference between an Incident, Problem, and Change', done: false },
      { id: 'c2', label: 'Know the structure of the ITIL service value chain / lifecycle', done: false },
      { id: 'c3', label: 'Understand SLAs, OLAs, and how they drive prioritization', done: false },
      { id: 'c4', label: 'Know the purpose of a CMDB (Configuration Management Database)', done: false },
      { id: 'c5', label: 'Understand the change management approval process at a high level', done: false },
    ],
    documentationLinks: [
      { id: 'axelos-itil', label: 'AXELOS — ITIL 4 overview', url: 'https://www.axelos.com/certifications/itil-service-management', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Coursera / edX — ITIL Foundation prep courses', url: 'https://www.coursera.org/', type: 'course' },
    ],
    miniProjects: [
      'Write example incident, problem, and change tickets for a realistic outage scenario, correctly classified',
      'Design a simple SLA table (response/resolution times) by priority level for a fictional helpdesk',
      'Map out a basic change management workflow: request, approval, implementation, review',
    ],
    interviewQuestions: [
      'What is the difference between an Incident and a Problem in ITIL terms?',
      'What is the purpose of Change Management?',
      'What is an SLA and how does it affect ticket prioritization?',
      'What is a CMDB used for?',
      'Describe the typical lifecycle of an incident ticket from creation to closure.',
    ],
    commonMistakes: [
      'Confusing "Incident" (restore service quickly) with "Problem" (find root cause) management',
      'Skipping the change management process for "small" changes that later cause outages',
      'Not linking related incidents to a single problem record, missing recurring patterns',
      'Treating ITIL as rigid bureaucracy rather than a flexible best-practice framework',
    ],
    nextTopics: ['incident-management', 'servicenow'],
  },

  servicenow: {
    overview: 'ServiceNow is the leading enterprise ITSM platform, used to manage incidents, requests, changes, and assets through a unified workflow engine. Practical ServiceNow experience is a frequently requested skill for Service Desk and IT Support roles at mid-to-large organizations.',
    checklist: [
      { id: 'c1', label: 'Comfortable navigating the ServiceNow UI (Incident, Request, Change modules)', done: false },
      { id: 'c2', label: 'Can create, categorize, and prioritize an incident ticket', done: false },
      { id: 'c3', label: 'Understand the Configuration Management Database (CMDB) within ServiceNow', done: false },
      { id: 'c4', label: 'Know how to use the Knowledge Base for self-service resolution', done: false },
      { id: 'c5', label: 'Understand basic reporting/dashboards for ticket metrics', done: false },
    ],
    documentationLinks: [
      { id: 'sn-docs', label: 'ServiceNow Product Documentation', url: 'https://docs.servicenow.com/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'ServiceNow Developer Program (free personal instance)', url: 'https://developer.servicenow.com/', type: 'tool' },
    ],
    miniProjects: [
      'Sign up for a free ServiceNow developer instance and create sample incident tickets',
      'Build a simple knowledge base article and link it to a common incident category',
      'Create a basic report/dashboard showing open tickets by priority',
    ],
    interviewQuestions: [
      'What is the difference between an Incident and a Request in ServiceNow?',
      'What is a CMDB and why does accurate CMDB data matter?',
      'How would you prioritize a queue of tickets with mixed severities?',
      'What is a Knowledge Base article and how does it reduce ticket volume?',
      'How do you use categories and assignment groups to route tickets correctly?',
    ],
    commonMistakes: [
      'Mis-categorizing tickets, causing them to be routed to the wrong team',
      'Closing tickets without proper resolution notes, losing knowledge for future incidents',
      'Not linking recurring incidents to a Problem record for root-cause tracking',
      'Ignoring SLA timers until they are already breached',
    ],
    nextTopics: ['itil', 'jira', 'zendesk'],
  },

  jira: {
    overview: 'Jira is Atlassian\'s project and issue tracking tool, widely used by both software teams (Agile/Scrum boards) and IT teams for ticket tracking. Familiarity with Jira is useful for IT Support roles working alongside development teams and for anyone contributing to agile workflows.',
    checklist: [
      { id: 'c1', label: 'Comfortable creating and managing issues (bugs, tasks, stories)', done: false },
      { id: 'c2', label: 'Understand the basics of Scrum boards vs Kanban boards', done: false },
      { id: 'c3', label: 'Know how to use epics, sprints, and backlogs', done: false },
      { id: 'c4', label: 'Can use JQL (Jira Query Language) for basic filtering', done: false },
      { id: 'c5', label: 'Understand issue workflows and status transitions', done: false },
    ],
    documentationLinks: [
      { id: 'atlassian-jira-docs', label: 'Atlassian — Jira documentation', url: 'https://support.atlassian.com/jira-software-cloud/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Atlassian University — free Jira courses', url: 'https://university.atlassian.com/', type: 'course' },
    ],
    miniProjects: [
      'Set up a free Jira site and build a Kanban board for a personal project',
      'Create an epic with 5+ linked stories and run a mock sprint',
      'Write and test 3 JQL queries to filter issues by assignee, status, and priority',
    ],
    interviewQuestions: [
      'What is the difference between a Scrum board and a Kanban board in Jira?',
      'What is an epic and how does it relate to stories and tasks?',
      'What is JQL and give an example of when you\'d use it.',
      'How would you customize a workflow for a new issue type?',
      'What is the difference between a sprint and a backlog?',
    ],
    commonMistakes: [
      'Letting the backlog grow unmanaged without regular grooming/prioritization',
      'Creating overly complex custom workflows that confuse the team',
      'Not linking related issues (blocks, duplicates), losing traceability',
      'Treating story points as a productivity metric instead of a relative-effort estimate',
    ],
    nextTopics: ['servicenow', 'itil'],
  },

  zendesk: {
    overview: 'Zendesk is a popular customer support and helpdesk platform used to manage support tickets, live chat, and knowledge bases. It is common in SaaS companies and customer-facing IT/support teams, making it a useful tool to know for Support and Helpdesk roles outside traditional enterprise IT.',
    checklist: [
      { id: 'c1', label: 'Comfortable creating, updating, and closing tickets', done: false },
      { id: 'c2', label: 'Understand macros, triggers, and automations', done: false },
      { id: 'c3', label: 'Know how to organize and use a knowledge base (Help Center)', done: false },
      { id: 'c4', label: 'Understand SLA policies and views for prioritizing tickets', done: false },
      { id: 'c5', label: 'Can pull basic reporting on ticket volume and resolution time', done: false },
    ],
    documentationLinks: [
      { id: 'zendesk-docs', label: 'Zendesk Help Center — product documentation', url: 'https://support.zendesk.com/hc/en-us', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Zendesk free trial + guided setup', url: 'https://www.zendesk.com/register/', type: 'tool' },
    ],
    miniProjects: [
      'Set up a Zendesk trial and configure a custom view for high-priority tickets',
      'Build a macro that responds to a common support scenario with a templated answer',
      'Create 3 knowledge base articles addressing your most common (imagined) support requests',
    ],
    interviewQuestions: [
      'What is the difference between a macro and a trigger in Zendesk?',
      'How would you set up views to help agents prioritize their queue?',
      'What is the value of a knowledge base / Help Center for reducing ticket volume?',
      'How do SLA policies affect ticket handling in Zendesk?',
      'How would you measure whether your support team is performing well?',
    ],
    commonMistakes: [
      'Overusing automations/triggers until ticket routing becomes unpredictable and hard to debug',
      'Writing macros that are too generic to actually help resolve the customer\'s issue',
      'Not tagging tickets consistently, making reporting and trend analysis unreliable',
      'Ignoring the knowledge base, leading to agents answering the same question repeatedly',
    ],
    nextTopics: ['jira', 'servicenow', 'communication'],
  },

  azure: {
    overview: 'Microsoft Azure is one of the two largest public cloud platforms, offering compute, storage, networking, identity, and managed services. For anyone in a Microsoft-centric IT career path, Azure fluency is often the natural next step after on-premises Windows Server/AD experience.',
    checklist: [
      { id: 'c1', label: 'Understand core Azure services: VMs, Storage Accounts, VNets, Resource Groups', done: false },
      { id: 'c2', label: 'Can deploy and configure a VM through the Azure Portal', done: false },
      { id: 'c3', label: 'Understand Azure Resource Manager (ARM) and resource groups', done: false },
      { id: 'c4', label: 'Know the basics of Azure networking (VNets, NSGs, peering)', done: false },
      { id: 'c5', label: 'Understand Azure cost management and the free tier limits', done: false },
      { id: 'c6', label: 'Have used the Azure CLI for at least one task', done: false },
    ],
    documentationLinks: [
      { id: 'ms-azure-docs', label: 'Microsoft Learn — Azure documentation', url: 'https://learn.microsoft.com/en-us/azure/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Microsoft Learn — Azure Fundamentals learning path', url: 'https://learn.microsoft.com/en-us/training/paths/azure-fundamentals/', type: 'course' },
      { id: 'p2', label: 'Azure free account (12 months + always-free tier)', url: 'https://azure.microsoft.com/en-us/free/', type: 'tool' },
    ],
    miniProjects: [
      'Deploy a VM in Azure and connect to it via SSH/RDP',
      'Set up a VNet with two subnets and a Network Security Group restricting traffic',
      'Deploy a static website using Azure Storage Account static website hosting',
      'Automate a resource group deployment using the Azure CLI or an ARM/Bicep template',
    ],
    interviewQuestions: [
      'What is a Resource Group and why does Azure organize resources this way?',
      'What is the difference between a Network Security Group and Azure Firewall?',
      'How would you estimate and control cost for an Azure deployment?',
      'What is the difference between Azure and Azure AD / Entra ID?',
      'How would you troubleshoot a VM that is unreachable over SSH/RDP?',
    ],
    commonMistakes: [
      'Leaving test resources running after a lab session, incurring unexpected costs',
      'Placing all resources in one Resource Group with no organizational strategy',
      'Opening NSG rules too broadly (0.0.0.0/0) instead of scoping to needed IP ranges',
      'Confusing Azure (the cloud platform) with Azure AD / Entra ID (the identity service)',
    ],
    nextTopics: ['azure-ad', 'iam', 'cloud-networking'],
  },

  aws: {
    overview: 'AWS (Amazon Web Services) is the largest public cloud provider, offering hundreds of services spanning compute (EC2), storage (S3), databases, networking, and more. AWS proficiency is one of the most in-demand skills across Cloud Engineering, DevOps, and modern Sysadmin roles.',
    checklist: [
      { id: 'c1', label: 'Understand core services: EC2, S3, VPC, IAM', done: false },
      { id: 'c2', label: 'Can launch and connect to an EC2 instance', done: false },
      { id: 'c3', label: 'Understand S3 buckets, storage classes, and access policies', done: false },
      { id: 'c4', label: 'Know how to build a basic VPC with public/private subnets', done: false },
      { id: 'c5', label: 'Understand the AWS shared responsibility model', done: false },
      { id: 'c6', label: 'Have used the AWS CLI for at least one task', done: false },
    ],
    documentationLinks: [
      { id: 'aws-docs', label: 'AWS Documentation', url: 'https://docs.aws.amazon.com/', type: 'documentation' },
      { id: 'aws-skill-builder', label: 'AWS Skill Builder', url: 'https://skillbuilder.aws/', type: 'course' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'AWS Free Tier', url: 'https://aws.amazon.com/free/', type: 'tool' },
      { id: 'p2', label: 'AWS Skill Builder — hands-on labs', url: 'https://skillbuilder.aws/', type: 'course' },
    ],
    miniProjects: [
      'Launch an EC2 instance, harden its security group, and host a simple web app',
      'Host a static website on S3 with public read access correctly scoped',
      'Build a VPC with public and private subnets, a NAT gateway, and route tables',
      'Write a Lambda function triggered by an S3 upload event',
    ],
    interviewQuestions: [
      'What is the AWS shared responsibility model?',
      'What is the difference between a security group and a network ACL?',
      'What is the difference between S3 storage classes (Standard, IA, Glacier)?',
      'How would you design a VPC with public and private subnets?',
      'What is IAM and how do IAM roles differ from IAM users?',
    ],
    commonMistakes: [
      'Leaving S3 buckets publicly accessible unintentionally, exposing sensitive data',
      'Not setting up billing alerts, resulting in surprise charges',
      'Using the root account for daily tasks instead of creating scoped IAM users/roles',
      'Opening security groups to 0.0.0.0/0 for convenience during testing and forgetting to close them',
    ],
    nextTopics: ['iam', 'cloud-networking', 'cloud-cost-management'],
  },

  iam: {
    overview: 'IAM (Identity and Access Management) governs who can do what within a cloud or enterprise environment — users, roles, permissions, and policies. Misconfigured IAM is one of the leading causes of cloud security breaches, making this a critical skill for security, cloud, and sysadmin roles alike.',
    checklist: [
      { id: 'c1', label: 'Understand the principle of least privilege', done: false },
      { id: 'c2', label: 'Know the difference between a user, group, role, and policy', done: false },
      { id: 'c3', label: 'Can write a basic least-privilege IAM policy (AWS or Azure)', done: false },
      { id: 'c4', label: 'Understand role-based access control (RBAC) vs attribute-based (ABAC)', done: false },
      { id: 'c5', label: 'Know why using roles for machine-to-machine access is preferred over static credentials', done: false },
    ],
    documentationLinks: [
      { id: 'aws-iam-docs', label: 'AWS IAM documentation', url: 'https://docs.aws.amazon.com/iam/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'AWS Skill Builder — IAM fundamentals', url: 'https://skillbuilder.aws/', type: 'course' },
    ],
    miniProjects: [
      'Create an IAM user with a custom least-privilege policy restricted to a single S3 bucket',
      'Create an IAM role for an EC2 instance to access S3 without storing static credentials',
      'Audit a sample set of IAM policies and identify over-permissive statements',
    ],
    interviewQuestions: [
      'What is the principle of least privilege and why does it matter?',
      'What is the difference between an IAM user and an IAM role?',
      'How would you grant an application access to a cloud resource without hardcoding credentials?',
      'What is the difference between RBAC and ABAC?',
      'How would you audit for over-permissive access in a cloud environment?',
    ],
    commonMistakes: [
      'Granting wildcard (*) permissions "just to get it working" and never tightening them later',
      'Sharing long-lived access keys instead of using roles or temporary credentials',
      'Not reviewing unused permissions/accounts periodically, leaving stale access in place',
      'Confusing authentication (who you are) with authorization (what you can do)',
    ],
    nextTopics: ['aws', 'azure', 'security-fundamentals'],
  },

  'cloud-storage': {
    overview: 'Cloud Storage covers object, block, and file storage services offered by cloud providers (S3, Azure Blob, EBS, Azure Disks) and the tradeoffs between them — durability, cost, and access patterns. Choosing the right storage type is a fundamental cloud architecture decision.',
    checklist: [
      { id: 'c1', label: 'Understand the difference between object, block, and file storage', done: false },
      { id: 'c2', label: 'Know common storage classes/tiers and their cost/retrieval tradeoffs', done: false },
      { id: 'c3', label: 'Understand storage access policies and public vs private access', done: false },
      { id: 'c4', label: 'Know how lifecycle policies automate tiering/deletion', done: false },
      { id: 'c5', label: 'Understand data redundancy options (e.g. LRS, GRS, cross-region replication)', done: false },
    ],
    documentationLinks: [
      { id: 'aws-s3-docs', label: 'AWS S3 documentation', url: 'https://docs.aws.amazon.com/s3/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'AWS Free Tier — S3 hands-on', url: 'https://aws.amazon.com/free/', type: 'tool' },
    ],
    miniProjects: [
      'Upload files to object storage and configure a lifecycle policy to auto-archive after 30 days',
      'Compare cost and retrieval latency across storage tiers for a sample dataset',
      'Attach a block storage volume to a VM and configure it to persist across reboots',
    ],
    interviewQuestions: [
      'What is the difference between object storage, block storage, and file storage?',
      'When would you choose a colder storage tier over standard storage?',
      'How do lifecycle policies help control storage costs?',
      'What is the difference between locally redundant and geo-redundant storage?',
      'How would you secure a storage bucket that should only be accessible internally?',
    ],
    commonMistakes: [
      'Leaving object storage buckets publicly readable by default',
      'Storing frequently-changing data in a "cold" storage tier meant for archival',
      'Not setting a lifecycle policy, letting old data accumulate cost indefinitely',
      'Confusing block storage (attached to one VM, like a hard drive) with object storage (accessed over HTTP APIs)',
    ],
    nextTopics: ['aws', 'azure', 'cloud-cost-management'],
  },

  'cloud-networking': {
    overview: 'Cloud Networking covers building secure, scalable network topologies in the cloud — VPCs/VNets, subnets, peering, load balancers, and hybrid connectivity back to on-premises networks. It extends traditional networking knowledge into the software-defined world of the cloud.',
    checklist: [
      { id: 'c1', label: 'Can design a VPC/VNet with public and private subnets', done: false },
      { id: 'c2', label: 'Understand route tables, internet gateways, and NAT gateways', done: false },
      { id: 'c3', label: 'Know how VPC/VNet peering connects separate networks', done: false },
      { id: 'c4', label: 'Understand load balancers (Layer 4 vs Layer 7)', done: false },
      { id: 'c5', label: 'Understand hybrid connectivity options (VPN, Direct Connect/ExpressRoute)', done: false },
    ],
    documentationLinks: [
      { id: 'aws-vpc-docs', label: 'AWS VPC documentation', url: 'https://docs.aws.amazon.com/vpc/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'AWS Skill Builder — Networking labs', url: 'https://skillbuilder.aws/', type: 'course' },
    ],
    miniProjects: [
      'Build a VPC with public/private subnets, an internet gateway, and a NAT gateway',
      'Peer two VPCs and verify connectivity between resources in each',
      'Deploy an application behind a load balancer distributing traffic across two instances',
    ],
    interviewQuestions: [
      'What is the difference between a public and private subnet in a VPC?',
      'What is the purpose of a NAT gateway?',
      'What is the difference between Layer 4 and Layer 7 load balancing?',
      'How does VPC peering differ from a site-to-site VPN between two cloud networks?',
      'How would you design network isolation between a dev and a production environment?',
    ],
    commonMistakes: [
      'Placing databases in public subnets when they should be private with no direct internet route',
      'Forgetting a NAT gateway is required for private subnet resources to reach the internet for updates',
      'Overlapping CIDR ranges between VPCs, preventing peering from working',
      'Not securing load balancer listeners, exposing unencrypted traffic on public endpoints',
    ],
    nextTopics: ['aws', 'azure', 'vpn'],
  },

  'cloud-cost-management': {
    overview: 'Cloud Cost Management covers monitoring, forecasting, and optimizing cloud spend — a skill that has become critical as cloud bills scale unpredictably with usage. Even junior cloud practitioners are expected to understand billing basics, budgets, and cost-saving techniques like right-sizing and reserved instances.',
    checklist: [
      { id: 'c1', label: 'Can set up a billing alert/budget in AWS or Azure', done: false },
      { id: 'c2', label: 'Understand the difference between on-demand, reserved, and spot pricing', done: false },
      { id: 'c3', label: 'Know how to identify and shut down unused/idle resources', done: false },
      { id: 'c4', label: 'Understand tagging strategy for cost allocation by team/project', done: false },
      { id: 'c5', label: 'Can read a cloud cost breakdown report and identify the top spend drivers', done: false },
    ],
    documentationLinks: [
      { id: 'aws-cost-docs', label: 'AWS Cost Management documentation', url: 'https://docs.aws.amazon.com/cost-management/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'AWS Free Tier billing dashboard practice', url: 'https://aws.amazon.com/free/', type: 'tool' },
    ],
    miniProjects: [
      'Set up a billing alert that triggers at a defined spend threshold',
      'Tag a set of sample resources by project/environment and generate a cost-by-tag report',
      'Identify and terminate deliberately-created idle resources in a lab account to practice cost cleanup',
    ],
    interviewQuestions: [
      'What is the difference between on-demand, reserved, and spot pricing?',
      'How would you identify what is driving an unexpectedly high cloud bill?',
      'What role does resource tagging play in cost management?',
      'What is "right-sizing" and why does it matter for cost control?',
      'How would you set up guardrails to prevent runaway cloud spend?',
    ],
    commonMistakes: [
      'Not setting billing alerts and only discovering overspend at the end of the billing cycle',
      'Leaving unused resources (idle VMs, unattached storage volumes) running indefinitely',
      'Ignoring tagging discipline, making it impossible to attribute cost to the right team',
      'Choosing on-demand pricing for stable, predictable workloads that would be cheaper reserved',
    ],
    nextTopics: ['aws', 'azure', 'cloud-storage'],
  },

  'security-fundamentals': {
    overview: 'Security Fundamentals covers the core principles that underlie all IT security work — the CIA triad, authentication vs authorization, common attack types, and defense-in-depth. Every IT role touches security in some way, making this foundational knowledge non-negotiable.',
    checklist: [
      { id: 'c1', label: 'Can explain the CIA triad (Confidentiality, Integrity, Availability)', done: false },
      { id: 'c2', label: 'Understand the difference between authentication and authorization', done: false },
      { id: 'c3', label: 'Know common attack types: phishing, malware, social engineering, brute force', done: false },
      { id: 'c4', label: 'Understand defense-in-depth as a security strategy', done: false },
      { id: 'c5', label: 'Know basic hardening practices (patching, least privilege, MFA)', done: false },
    ],
    documentationLinks: [
      { id: 'nist-csf', label: 'NIST Cybersecurity Framework', url: 'https://www.nist.gov/cyberframework', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'TryHackMe — Introduction to Cyber Security path', url: 'https://tryhackme.com/', type: 'course' },
    ],
    miniProjects: [
      'Perform a basic security audit of a personal machine (patch status, open ports, password hygiene)',
      'Set up MFA on 5 accounts that don\'t already have it and document the process',
      'Identify and analyze a real phishing email (safely, from a public phishing sample archive)',
    ],
    interviewQuestions: [
      'What does the CIA triad stand for and what does each term mean?',
      'What is the difference between authentication and authorization?',
      'What is defense-in-depth and why is relying on a single control risky?',
      'What is social engineering and how would you train users to recognize it?',
      'How would you prioritize which vulnerabilities to patch first?',
    ],
    commonMistakes: [
      'Relying on a single security control (e.g. just a firewall) instead of layered defenses',
      'Treating security as an IT-only concern instead of an organization-wide responsibility',
      'Confusing authentication (proving identity) with authorization (what that identity can access)',
      'Delaying patching because "nothing has happened yet"',
    ],
    nextTopics: ['mfa', 'firewalls', 'incident-management'],
  },

  mfa: {
    overview: 'Multi-Factor Authentication (MFA) requires users to verify their identity using two or more independent factors — something you know, have, or are — dramatically reducing the risk of credential-based account compromise. Deploying and troubleshooting MFA is one of the highest-impact, lowest-cost security improvements an IT professional can make.',
    checklist: [
      { id: 'c1', label: 'Can explain the three factor categories (knowledge, possession, inherence)', done: false },
      { id: 'c2', label: 'Understand the difference between SMS, authenticator app, and hardware key MFA', done: false },
      { id: 'c3', label: 'Have enabled MFA on a real account using an authenticator app', done: false },
      { id: 'c4', label: 'Understand why SMS-based MFA is weaker than app-based or hardware MFA', done: false },
      { id: 'c5', label: 'Know how to help a user recover from a lost MFA device', done: false },
    ],
    documentationLinks: [
      { id: 'cisa-mfa', label: 'CISA — Multi-Factor Authentication guidance', url: 'https://www.cisa.gov/MFA', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Microsoft Learn — Configure MFA module', url: 'https://learn.microsoft.com/en-us/training/', type: 'course' },
    ],
    miniProjects: [
      'Enable app-based MFA on every personal account that supports it and document each setup',
      'Configure MFA enforcement in a test Azure AD/Entra tenant',
      'Write a short runbook for how to handle "user lost their MFA device" support tickets',
    ],
    interviewQuestions: [
      'What are the three categories of authentication factors?',
      'Why is SMS-based MFA considered weaker than an authenticator app?',
      'How would you handle a user who lost the phone their MFA app was on?',
      'What is MFA fatigue and how can organizations defend against it?',
      'What is the difference between MFA and single sign-on (SSO)?',
    ],
    commonMistakes: [
      'Relying solely on SMS MFA, which is vulnerable to SIM-swapping attacks',
      'Not having a documented account-recovery process, forcing risky manual workarounds',
      'Approving MFA push notifications reflexively without checking if you initiated the login (MFA fatigue attacks)',
      'Assuming MFA alone makes an account unhackable and neglecting other basic hygiene like strong passwords',
    ],
    nextTopics: ['security-fundamentals', 'azure-ad', 'incident-management'],
  },

  bitlocker: {
    overview: 'BitLocker is Windows\' built-in full-disk encryption feature, protecting data at rest if a device is lost or stolen. It is a standard requirement in most corporate security policies and a common IT Support task — enabling it, managing recovery keys, and troubleshooting TPM issues.',
    checklist: [
      { id: 'c1', label: 'Understand what BitLocker protects against (data-at-rest, lost/stolen devices)', done: false },
      { id: 'c2', label: 'Know the role of the TPM (Trusted Platform Module) in BitLocker', done: false },
      { id: 'c3', label: 'Have enabled BitLocker on a drive and backed up the recovery key', done: false },
      { id: 'c4', label: 'Know how to back up recovery keys to Azure AD/Entra ID or AD', done: false },
      { id: 'c5', label: 'Can troubleshoot a BitLocker recovery prompt on boot', done: false },
    ],
    documentationLinks: [
      { id: 'ms-bitlocker-docs', label: 'Microsoft Learn — BitLocker documentation', url: 'https://learn.microsoft.com/en-us/windows/security/information-protection/bitlocker/bitlocker-overview', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Microsoft Learn — BitLocker deployment guide', url: 'https://learn.microsoft.com/en-us/training/', type: 'course' },
    ],
    miniProjects: [
      'Enable BitLocker on a test VM/drive and store the recovery key in Entra ID',
      'Simulate a recovery scenario: trigger a recovery prompt and use the stored key to unlock',
      'Configure a Group Policy that enforces BitLocker on all fixed drives',
    ],
    interviewQuestions: [
      'What does BitLocker protect against, and what does it NOT protect against?',
      'What is the role of the TPM in BitLocker encryption?',
      'How would you help a user who is stuck at a BitLocker recovery screen?',
      'Where should BitLocker recovery keys be stored, and why does that matter?',
      'What happens to BitLocker-encrypted data if the recovery key is lost?',
    ],
    commonMistakes: [
      'Enabling BitLocker without backing up the recovery key anywhere, causing permanent data loss on trigger events',
      'Assuming BitLocker protects data if the user is already logged in — it protects data at rest, not from a compromised active session',
      'Not accounting for BIOS/firmware updates triggering unexpected recovery prompts',
      'Forgetting to enable BitLocker on removable/USB drives when policy requires it',
    ],
    nextTopics: ['security-fundamentals', 'windows-10-11'],
  },

  siem: {
    overview: 'SIEM (Security Information and Event Management) systems aggregate and correlate log data from across an organization to detect and respond to security threats in real time. Understanding SIEM concepts is essential for SOC analyst, security engineering, and advanced sysadmin roles.',
    checklist: [
      { id: 'c1', label: 'Understand what a SIEM does: log aggregation, correlation, alerting', done: false },
      { id: 'c2', label: 'Know the difference between a SIEM and a simple log aggregator', done: false },
      { id: 'c3', label: 'Understand what a detection rule/correlation rule is', done: false },
      { id: 'c4', label: 'Know the basics of triaging a SIEM alert', done: false },
      { id: 'c5', label: 'Understand the concept of a false positive and how to tune for it', done: false },
    ],
    documentationLinks: [
      { id: 'ms-sentinel-docs', label: 'Microsoft Learn — Microsoft Sentinel (SIEM) documentation', url: 'https://learn.microsoft.com/en-us/azure/sentinel/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'TryHackMe — SOC/SIEM-focused rooms', url: 'https://tryhackme.com/', type: 'article' },
      { id: 'p2', label: 'LetsDefend — SOC analyst simulation platform', url: 'https://letsdefend.io/', type: 'article' },
    ],
    miniProjects: [
      'Set up a free-tier SIEM (e.g. Wazuh or Microsoft Sentinel trial) and ingest logs from a test VM',
      'Write a basic correlation rule that flags repeated failed login attempts',
      'Triage a simulated alert on a SOC-training platform and document your investigation steps',
    ],
    interviewQuestions: [
      'What is the core function of a SIEM?',
      'What is a false positive and why does excessive false-positive volume hurt a SOC team?',
      'How would you triage a "multiple failed logins followed by a success" alert?',
      'What is log correlation and why is it more powerful than reviewing individual logs?',
      'What data sources would you prioritize feeding into a SIEM for a small organization?',
    ],
    commonMistakes: [
      'Ingesting every possible log source at once without a plan, causing alert fatigue',
      'Not tuning detection rules, drowning analysts in false positives',
      'Treating a SIEM alert as confirmed incident without investigation/triage',
      'Ignoring log retention policy requirements relevant to compliance',
    ],
    nextTopics: ['incident-management', 'security-fundamentals'],
  },

  'incident-management': {
    overview: 'Incident Management is the structured process of responding to and resolving security or service incidents — detection, containment, eradication, recovery, and lessons learned. Whether it\'s a phishing compromise or a server outage, following a consistent incident process minimizes damage and downtime.',
    checklist: [
      { id: 'c1', label: 'Can list the phases of incident response (Prep, Detect, Contain, Eradicate, Recover, Lessons Learned)', done: false },
      { id: 'c2', label: 'Understand the difference between containment and eradication', done: false },
      { id: 'c3', label: 'Know what should go into a post-incident review', done: false },
      { id: 'c4', label: 'Understand escalation paths and communication during an active incident', done: false },
      { id: 'c5', label: 'Have written or reviewed a sample incident response runbook', done: false },
    ],
    documentationLinks: [
      { id: 'nist-ir-guide', label: 'NIST SP 800-61 — Computer Security Incident Handling Guide', url: 'https://csrc.nist.gov/pubs/sp/800/61/r2/final', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'TryHackMe — Incident Response rooms', url: 'https://tryhackme.com/', type: 'article' },
    ],
    miniProjects: [
      'Write an incident response runbook for a simulated ransomware scenario',
      'Run a tabletop exercise with a fictional "compromised admin account" scenario and document each phase',
      'Draft a post-incident review template that captures root cause and follow-up actions',
    ],
    interviewQuestions: [
      'What are the main phases of incident response?',
      'What is the difference between containment and eradication?',
      'Why is a post-incident review (lessons learned) important even after the issue is resolved?',
      'How would you communicate status during an active, ongoing incident to non-technical stakeholders?',
      'What is the difference between an incident and a problem?',
    ],
    commonMistakes: [
      'Jumping straight to eradication (wiping/rebuilding) before containing the incident, potentially destroying evidence',
      'Not having a defined escalation path, causing confusion about who owns decisions during an incident',
      'Skipping the post-incident review once the immediate fire is out',
      'Communicating too little (or too technically) with non-technical stakeholders during an incident',
    ],
    nextTopics: ['security-fundamentals', 'siem', 'itil'],
  },

  troubleshooting: {
    overview: 'Troubleshooting Methodology is a structured approach to diagnosing and resolving technical problems — identify the problem, establish a theory, test it, implement a fix, and verify/document. It is arguably the single most valuable meta-skill in IT, applicable across hardware, networking, software, and cloud issues.',
    checklist: [
      { id: 'c1', label: 'Can describe a structured troubleshooting methodology from memory', done: false },
      { id: 'c2', label: 'Practice isolating variables (change one thing at a time)', done: false },
      { id: 'c3', label: 'Comfortable asking effective diagnostic questions to a user', done: false },
      { id: 'c4', label: 'Know when to escalate versus continuing to troubleshoot', done: false },
      { id: 'c5', label: 'Document root cause and resolution after every non-trivial ticket', done: false },
    ],
    documentationLinks: [
      { id: 'comptia-troubleshooting', label: 'CompTIA A+ troubleshooting methodology reference', url: 'https://www.comptia.org/certifications/a', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'r/talesfromtechsupport style scenario practice (write-your-own drills)', url: 'https://www.reddit.com/r/talesfromtechsupport/', type: 'article' },
    ],
    miniProjects: [
      'Write a personal troubleshooting checklist you apply to every new ticket',
      'Deliberately break a lab VM (network, service, permissions) and diagnose it using only the methodology, no shortcuts',
      'Document 5 past problems you solved using the "identify, theorize, test, resolve, verify" structure',
    ],
    interviewQuestions: [
      'Walk me through your troubleshooting process for an issue you have never seen before.',
      'How do you decide when to escalate a ticket instead of continuing to investigate?',
      'Describe a time you fixed a problem, but the same issue came back. What did you learn?',
      'How do you isolate whether an issue is client-side, network, or server-side?',
      'What questions would you ask a user reporting "the internet is slow"?',
    ],
    commonMistakes: [
      'Changing multiple things at once, making it impossible to know what actually fixed the issue',
      'Jumping to a fix before confirming the root cause, leading to recurring problems',
      'Not documenting the resolution, forcing the next person to re-diagnose from scratch',
      'Assuming the user\'s description of the problem is the actual root cause without verifying',
    ],
    nextTopics: ['communication', 'documentation'],
  },

  communication: {
    overview: 'Communication Skills for IT means translating technical concepts for non-technical stakeholders, managing expectations during outages, and writing clear updates. Technical skill alone rarely determines career progression — the ability to communicate clearly is what separates senior IT professionals from purely technical ones.',
    checklist: [
      { id: 'c1', label: 'Can explain a technical issue to a non-technical person without jargon', done: false },
      { id: 'c2', label: 'Practice active listening techniques during support calls', done: false },
      { id: 'c3', label: 'Comfortable delivering bad news (delays, outages) professionally', done: false },
      { id: 'c4', label: 'Can write a clear, concise status update during an incident', done: false },
      { id: 'c5', label: 'Know how to de-escalate a frustrated user or stakeholder', done: false },
    ],
    documentationLinks: [
      { id: 'mit-comm-guide', label: 'MIT OpenCourseWare — Technical Communication', url: 'https://ocw.mit.edu/', type: 'course' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Toastmasters International — public speaking practice', url: 'https://www.toastmasters.org/', type: 'article' },
    ],
    miniProjects: [
      'Rewrite a technical incident report in plain language for an executive audience',
      'Record yourself explaining a technical concept (e.g. DNS) to a "5-year-old" and refine it',
      'Draft 3 status-update templates for outage communication at different severity levels',
    ],
    interviewQuestions: [
      'How would you explain a network outage to a non-technical executive?',
      'Describe a time you had to deliver bad news to a frustrated user. How did you handle it?',
      'How do you make sure you understood a user\'s problem correctly before acting?',
      'How would you write a status update for an ongoing incident with no ETA yet?',
      'How do you adjust your communication style for different audiences (engineers vs. management)?',
    ],
    commonMistakes: [
      'Using unexplained jargon with non-technical audiences, causing confusion or distrust',
      'Assuming silence from a user means the issue is resolved instead of confirming explicitly',
      'Over-promising a fix timeline under pressure, then having to walk it back',
      'Not documenting communications during an incident, losing an audit trail',
    ],
    nextTopics: ['troubleshooting', 'documentation', 'soft-skills-general'],
  },

  documentation: {
    overview: 'Technical Documentation is the practice of writing clear runbooks, knowledge base articles, and system documentation so that knowledge doesn\'t live only in one person\'s head. Good documentation reduces ticket resolution time, speeds up onboarding, and is often overlooked until its absence causes a costly outage.',
    checklist: [
      { id: 'c1', label: 'Can write a clear step-by-step runbook for a routine task', done: false },
      { id: 'c2', label: 'Understand the difference between a runbook, a knowledge base article, and a system diagram', done: false },
      { id: 'c3', label: 'Know how to structure documentation for scanability (headers, lists, examples)', done: false },
      { id: 'c4', label: 'Practice keeping documentation up to date after changes', done: false },
      { id: 'c5', label: 'Have documented at least one real system or process at work/in a lab', done: false },
    ],
    documentationLinks: [
      { id: 'google-docs-style', label: 'Google Developer Documentation Style Guide', url: 'https://developers.google.com/style', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Write the Docs — community resources on technical writing', url: 'https://www.writethedocs.org/', type: 'article' },
    ],
    miniProjects: [
      'Write a runbook for restoring a service from backup, tested by having someone else follow it exactly',
      'Document a home lab network topology with a diagram and an accompanying reference doc',
      'Create a knowledge base article for a common ticket type, including screenshots',
    ],
    interviewQuestions: [
      'What makes documentation genuinely useful versus just existing?',
      'How do you decide what level of detail a runbook needs?',
      'How do you keep documentation from going stale after systems change?',
      'What is the difference between a runbook and a knowledge base article?',
      'Describe a time missing documentation caused a delay or mistake.',
    ],
    commonMistakes: [
      'Writing documentation once and never updating it after the system changes',
      'Assuming institutional knowledge in the reader\'s head, skipping steps that seem "obvious"',
      'Burying critical steps in dense paragraphs instead of clear numbered steps',
      'Not testing a runbook by having someone unfamiliar follow it literally',
    ],
    nextTopics: ['communication', 'troubleshooting'],
  },

  'soft-skills-general': {
    overview: 'Soft Skills for IT covers the interpersonal and professional habits that determine how effectively technical knowledge translates into real workplace impact — time management, teamwork, adaptability, and customer service mindset. Employers consistently rank these as equally important to technical skills for entry-level hires.',
    checklist: [
      { id: 'c1', label: 'Practice prioritizing multiple competing tickets/tasks', done: false },
      { id: 'c2', label: 'Comfortable giving and receiving constructive feedback', done: false },
      { id: 'c3', label: 'Understand customer service basics: empathy, patience, ownership', done: false },
      { id: 'c4', label: 'Practice staying calm and professional under pressure', done: false },
      { id: 'c5', label: 'Know how to ask for help without appearing incompetent', done: false },
    ],
    documentationLinks: [
      { id: 'hbr-soft-skills', label: 'Harvard Business Review — workplace communication and teamwork articles', url: 'https://hbr.org/', type: 'article' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Coursera — Professional Skills for the Workplace (free audit option)', url: 'https://www.coursera.org/', type: 'course' },
    ],
    miniProjects: [
      'Keep a one-week log of how you prioritized tasks and reflect on what you\'d change',
      'Practice a mock "angry customer" support call with a friend and get feedback',
      'Write a short self-reflection on a time you asked for help and what you learned',
    ],
    interviewQuestions: [
      'How do you prioritize when you have three urgent tickets at once?',
      'Tell me about a time you made a mistake at work. How did you handle it?',
      'How do you stay calm when a user or stakeholder is frustrated with you?',
      'Describe a time you had to work with a difficult teammate.',
      'How do you know when to ask for help versus keep trying on your own?',
    ],
    commonMistakes: [
      'Trying to solve everything solo instead of asking for help early enough',
      'Treating soft skills as "nice to have" instead of actively practicing them like a technical skill',
      'Reacting defensively to feedback instead of using it to improve',
      'Letting frustration with a user show, even when the user is being difficult',
    ],
    nextTopics: ['communication', 'interview-preparation'],
  },

  'interview-preparation': {
    overview: 'Interview Preparation covers how to present your technical skills, projects, and experience effectively in IT job interviews — from behavioral questions to whiteboard troubleshooting scenarios. Strong technical skills won\'t land a job if they can\'t be communicated clearly under interview pressure.',
    checklist: [
      { id: 'c1', label: 'Have a prepared answer for "tell me about yourself" tailored to IT roles', done: false },
      { id: 'c2', label: 'Can answer behavioral questions using the STAR method', done: false },
      { id: 'c3', label: 'Have practiced explaining 2-3 personal/lab projects clearly and confidently', done: false },
      { id: 'c4', label: 'Comfortable with common technical screening questions for your target role', done: false },
      { id: 'c5', label: 'Have a list of thoughtful questions to ask the interviewer', done: false },
    ],
    documentationLinks: [
      { id: 'indeed-interview-guide', label: 'Indeed Career Guide — Interview Tips', url: 'https://www.indeed.com/career-advice/interviewing', type: 'article' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Pramp — free peer mock interviews', url: 'https://www.pramp.com/', type: 'article' },
    ],
    miniProjects: [
      'Write and rehearse STAR-format answers for 5 common behavioral questions',
      'Do a mock interview with a peer covering both behavioral and technical questions',
      'Prepare a 2-minute walkthrough of your strongest lab/portfolio project',
    ],
    interviewQuestions: [
      'Tell me about yourself and why you\'re interested in this role.',
      'Describe a technical problem you solved and how you approached it.',
      'Tell me about a time you disagreed with a teammate or manager. What happened?',
      'What is a project you\'re most proud of, and what would you do differently?',
      'Why do you want to work in IT/this specific field?',
      'What questions do you have for us?',
    ],
    commonMistakes: [
      'Giving vague answers to behavioral questions instead of using a structured format like STAR',
      'Not researching the company or role before the interview',
      'Failing to prepare questions to ask the interviewer, signaling low genuine interest',
      'Undervaluing personal lab/home projects as "not real experience"',
    ],
    nextTopics: ['resume-linkedin', 'communication', 'english-for-it'],
  },

  'english-for-it': {
    overview: 'A practical course for using English in IT support, software development, and cloud teams. Work through six units: technical vocabulary, reading documentation, code and Git language, bug reports, team communication, and technical interviews. Every unit uses real phrases and short tasks you can reuse at work.',
    concepts: [
      'Unit 1 · Core IT vocabulary: issue, incident, outage, latency, deployment, permission, dependency.',
      'Unit 2 · Read documentation: prerequisites, configure, retrieve, deprecated, expected output, troubleshooting.',
      'Unit 3 · Programming English: variable, parameter, return value, throw an error, handle an exception, edge case.',
      'Unit 4 · Git and code review: commit, branch, merge, pull request, reproduce, refactor, regression.',
      'Unit 5 · Tickets and meetings: impact, steps to reproduce, workaround, owner, blocker, next update.',
      'Unit 6 · Explain your work: describe a design choice, debug aloud, summarize a project, and ask for clarification.',
    ],
    realExamples: [
      'Code: “getUserById” names an action and its object. “x” hides meaning; “retryCount” tells the next developer what the value stores.',
      'Commit: “Fix token refresh when the access token expires” is clearer than “Changes” because it states the action and condition.',
      'Pull request: “What changed / Why / How to test” gives reviewers context and a reproducible verification path.',
      'Support ticket: “After the 2.4.1 deployment, users in the EU receive HTTP 403 when exporting reports. Reproduced in Chrome; no workaround yet.” separates timing, impact, evidence, and status.',
    ],
    checklist: [
      { id: 'c1', label: 'Comfortable reading official technical documentation in English', done: false },
      { id: 'c2', label: 'Know common IT/business email phrases and etiquette', done: false },
      { id: 'c3', label: 'Practice explaining technical concepts out loud in English', done: false },
      { id: 'c4', label: 'Comfortable participating in an English-language stand-up or call', done: false },
      { id: 'c5', label: 'Have practiced writing clear, concise ticket updates in English', done: false },
    ],
    documentationLinks: [
      { id: 'microsoft-style-guide', label: 'Microsoft Writing Style Guide', url: 'https://learn.microsoft.com/en-us/style-guide/welcome/', type: 'documentation' },
      { id: 'github-writing', label: 'GitHub Docs · Writing on GitHub', url: 'https://docs.github.com/en/get-started/writing-on-github', type: 'documentation' },
      { id: 'mdn-glossary', label: 'MDN · Web technology glossary', url: 'https://developer.mozilla.org/en-US/docs/Glossary', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'freeCodeCamp — free coding courses and documentation practice', url: 'https://www.freecodecamp.org/', type: 'course' },
      { id: 'p2', label: 'Exercism — practice programming with English instructions', url: 'https://exercism.org/', type: 'course' },
    ],
    miniProjects: [
      'Write a clear bug report in English with expected behavior, actual behavior, steps to reproduce, and environment.',
      'Improve five variable or function names and explain why each new name is more precise.',
      'Write three Git commit messages and a pull request description for a small change in a practice repository.',
      'Read an official API or programming guide and write a five-sentence summary using its key terms.',
      'Give a two-minute English walkthrough of a project: goal, architecture, challenge, and result.',
      'Practice a stand-up update: what you completed, what you are doing next, and any blocker.',
    ],
    interviewQuestions: [
      'How do you handle a technical call when you don\'t understand a word or phrase?',
      'How would you write a professional follow-up email after not hearing back on a ticket?',
      'How do you make sure your written updates are clear to both technical and non-technical readers?',
      'Describe how you\'d explain a technical outage update to an international team.',
    ],
    commonMistakes: [
      'Avoiding speaking up on calls out of fear of grammar mistakes, which slows down real learning',
      'Translating idioms literally instead of learning the natural English equivalent',
      'Writing overly formal or overly casual messages inappropriate for the workplace context',
      'Not asking for clarification when a word or acronym is unfamiliar, leading to misunderstandings',
    ],
    nextTopics: ['communication', 'interview-preparation'],
  },

  'resume-linkedin': {
    overview: 'Resume & LinkedIn Optimization covers presenting your IT skills and projects in a way that passes both automated screening (ATS) and human review. A technically strong candidate with a weak resume or LinkedIn profile often gets filtered out before ever reaching an interview.',
    checklist: [
      { id: 'c1', label: 'Have a resume tailored to a specific IT role with quantified achievements', done: false },
      { id: 'c2', label: 'Understand how ATS (Applicant Tracking Systems) parse resumes and keywords', done: false },
      { id: 'c3', label: 'Have an up-to-date LinkedIn profile with a clear headline and summary', done: false },
      { id: 'c4', label: 'Have listed relevant certifications and projects prominently', done: false },
      { id: 'c5', label: 'Have asked at least one person to review your resume/LinkedIn critically', done: false },
    ],
    documentationLinks: [
      { id: 'linkedin-learning-guide', label: 'LinkedIn — Profile optimization guidance', url: 'https://www.linkedin.com/help/linkedin', type: 'article' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Jobscan — resume/ATS keyword matching (free scans)', url: 'https://www.jobscan.co/', type: 'tool' },
    ],
    miniProjects: [
      'Rewrite your resume bullet points using the "action verb + task + quantified result" format',
      'Run your resume through an ATS-compatibility checker and fix flagged issues',
      'Rewrite your LinkedIn headline and About section to target a specific IT role',
    ],
    interviewQuestions: [
      'How would you tailor your resume differently for a Help Desk role versus a Cloud Engineer role?',
      'What makes a resume bullet point strong versus weak?',
      'How does an ATS affect how you should format your resume?',
      'What should a LinkedIn headline communicate beyond just your job title?',
      'How do you showcase personal/lab projects on a resume with no professional experience yet?',
    ],
    commonMistakes: [
      'Using a single generic resume for every application instead of tailoring keywords to each posting',
      'Listing responsibilities instead of quantified achievements ("Managed tickets" vs "Resolved 40+ tickets/week, 95% CSAT")',
      'Using complex tables/graphics that break ATS parsing',
      'Leaving LinkedIn incomplete or inactive, which recruiters check as a credibility signal',
    ],
    nextTopics: ['interview-preparation', 'github'],
  },
}
