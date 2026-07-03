import type { Topic } from '@/types'

/**
 * Additional TOPIC_DETAILS entries — Windows Server & Virtualization categories.
 * Merged into TOPIC_DETAILS in topic-details.ts via spread.
 */
export const TOPIC_DETAILS_2: Partial<Record<string, Partial<Topic>>> = {
  'windows-server': {
    overview: 'Windows Server is Microsoft\'s server operating system, hosting core enterprise services like Active Directory, file/print sharing, DHCP, DNS, and IIS. Nearly every mid-size or larger organization running Microsoft infrastructure needs administrators who understand Windows Server roles and management.',
    checklist: [
      { id: 'c1', label: 'Understand Windows Server roles and features (AD DS, DNS, DHCP, IIS, File Server)', done: false },
      { id: 'c2', label: 'Can install and configure Windows Server in a VM', done: false },
      { id: 'c3', label: 'Know the difference between Server Core and Desktop Experience', done: false },
      { id: 'c4', label: 'Can manage Windows Server remotely with Server Manager and PowerShell', done: false },
      { id: 'c5', label: 'Understand Windows Server licensing basics (CALs)', done: false },
    ],
    documentationLinks: [
      { id: 'ms-winserver-docs', label: 'Microsoft Learn — Windows Server documentation', url: 'https://learn.microsoft.com/en-us/windows-server/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Microsoft Learn — Windows Server learning paths', url: 'https://learn.microsoft.com/en-us/training/', type: 'course' },
    ],
    miniProjects: [
      'Deploy a Windows Server VM and install the AD DS, DNS, and DHCP roles',
      'Set up a file server with shared folders and NTFS/share permissions',
      'Configure Server Core and manage it entirely via PowerShell remoting',
    ],
    interviewQuestions: [
      'What is the difference between Server Core and Desktop Experience?',
      'What roles would you install on a new Windows Server to make it a domain controller?',
      'How do NTFS permissions differ from share permissions, and which wins when they conflict?',
      'How would you remotely manage a headless Windows Server?',
      'What is the difference between a Windows Server role and a feature?',
    ],
    commonMistakes: [
      'Confusing NTFS and share permissions — the most restrictive combination of the two always applies',
      'Installing unnecessary roles/features, increasing the attack surface',
      'Not planning for licensing (CALs) before deploying in a production environment',
      'Skipping regular patching schedules on server infrastructure',
    ],
    nextTopics: ['active-directory', 'group-policy', 'azure-ad'],
  },

  'group-policy': {
    overview: 'Group Policy is the mechanism Windows domains use to centrally enforce configuration — security settings, software deployment, drive mappings, and more — across thousands of computers and users at once. It is one of the highest-leverage tools in Windows administration for consistency and security enforcement.',
    checklist: [
      { id: 'c1', label: 'Can create and link a GPO to an OU', done: false },
      { id: 'c2', label: 'Understand the LSDOU precedence order', done: false },
      { id: 'c3', label: 'Know the difference between Computer Configuration and User Configuration', done: false },
      { id: 'c4', label: 'Can use gpresult and RSoP to troubleshoot applied policies', done: false },
      { id: 'c5', label: 'Have deployed software or a mapped drive via GPO', done: false },
    ],
    documentationLinks: [
      { id: 'ms-gpo-docs', label: 'Microsoft Learn — Group Policy documentation', url: 'https://learn.microsoft.com/en-us/windows/security/threat-protection/security-policy-settings/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Microsoft Learn — Group Policy training', url: 'https://learn.microsoft.com/en-us/training/', type: 'course' },
    ],
    miniProjects: [
      'Create a GPO that enforces a password policy and screen-lock timeout',
      'Deploy a mapped network drive to a specific OU via GPO',
      'Use gpresult /h to generate and analyze an HTML report of applied policies',
    ],
    interviewQuestions: [
      'What is the order of precedence for Group Policy application (LSDOU)?',
      'What is the difference between Group Policy enforcement and blocking inheritance?',
      'How would you troubleshoot a GPO that isn\'t applying as expected?',
      'What is the difference between a GPO linked to a domain vs an OU?',
      'How does loopback processing change how GPOs apply?',
    ],
    commonMistakes: [
      'Linking a GPO at the domain level when it should be scoped to a specific OU',
      'Forgetting that "Block Inheritance" doesn\'t override GPOs marked "Enforced"',
      'Not testing GPO changes in a test OU before applying broadly',
      'Assuming a GPO applied instantly without running gpupdate or waiting for the refresh interval',
    ],
    nextTopics: ['active-directory', 'windows-server'],
  },

  'microsoft-365': {
    overview: 'Microsoft 365 Admin covers managing the cloud productivity suite — Exchange Online, Teams, SharePoint, licensing, and security — through the Microsoft 365 admin center. It is a core skill for IT Support roles at any organization that has moved (or is moving) away from on-premises Exchange/file servers.',
    checklist: [
      { id: 'c1', label: 'Comfortable navigating the Microsoft 365 admin center', done: false },
      { id: 'c2', label: 'Can create/manage users and assign licenses', done: false },
      { id: 'c3', label: 'Understand the relationship between M365 and Azure AD / Entra ID', done: false },
      { id: 'c4', label: 'Know how to manage basic security defaults (MFA enforcement, conditional access basics)', done: false },
      { id: 'c5', label: 'Can use the Microsoft 365 admin PowerShell modules', done: false },
    ],
    documentationLinks: [
      { id: 'ms-365-docs', label: 'Microsoft Learn — Microsoft 365 admin documentation', url: 'https://learn.microsoft.com/en-us/microsoft-365/admin/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Microsoft 365 Developer Program (free sandbox tenant)', url: 'https://developer.microsoft.com/en-us/microsoft-365/dev-program', type: 'tool' },
    ],
    miniProjects: [
      'Spin up a free Microsoft 365 developer tenant and create/license 5 test users',
      'Configure a security baseline: MFA enforcement and a basic Conditional Access policy',
      'Use PowerShell (ExchangeOnlineManagement module) to bulk-update mailbox settings',
    ],
    interviewQuestions: [
      'What is the difference between Microsoft 365 and Azure AD / Entra ID?',
      'How do you assign and manage licenses at scale?',
      'What is the difference between a shared mailbox and a distribution list?',
      'How would you troubleshoot a user who can\'t access their mailbox after being licensed?',
      'What is Conditional Access and what problem does it solve?',
    ],
    commonMistakes: [
      'Assigning licenses without understanding what services they actually enable',
      'Not enabling MFA by default, leaving accounts vulnerable to credential-based attacks',
      'Confusing on-premises AD sync issues with pure cloud (Entra ID) issues',
      'Forgetting that removing a license doesn\'t immediately delete the underlying mailbox data',
    ],
    nextTopics: ['azure-ad', 'exchange', 'sharepoint'],
  },

  exchange: {
    overview: 'Exchange Online is Microsoft\'s cloud-hosted email and calendaring service, part of Microsoft 365. Administering mailboxes, distribution groups, mail flow rules, and troubleshooting delivery issues is a common responsibility for IT Support and Sysadmin roles in Microsoft-centric organizations.',
    checklist: [
      { id: 'c1', label: 'Can create and manage mailboxes, shared mailboxes, and distribution groups', done: false },
      { id: 'c2', label: 'Understand mail flow (transport) rules and how they route messages', done: false },
      { id: 'c3', label: 'Know how to read message headers to trace a delivery issue', done: false },
      { id: 'c4', label: 'Understand SPF, DKIM, and DMARC at a basic level', done: false },
      { id: 'c5', label: 'Can use the Exchange Online PowerShell module for bulk admin tasks', done: false },
    ],
    documentationLinks: [
      { id: 'ms-exo-docs', label: 'Microsoft Learn — Exchange Online documentation', url: 'https://learn.microsoft.com/en-us/exchange/exchange-online', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Microsoft 365 Developer Program sandbox', url: 'https://developer.microsoft.com/en-us/microsoft-365/dev-program', type: 'tool' },
    ],
    miniProjects: [
      'Create a shared mailbox and configure delegate access for two users',
      'Set up a mail flow rule that adds a disclaimer to outbound external email',
      'Configure SPF/DKIM/DMARC records for a test domain and validate them',
    ],
    interviewQuestions: [
      'What is the difference between a shared mailbox and a regular licensed mailbox?',
      'How would you troubleshoot a "message not delivered" complaint?',
      'What do SPF, DKIM, and DMARC each protect against?',
      'What is a mail flow (transport) rule and give an example use case.',
      'How do you check message trace logs in Exchange Online?',
    ],
    commonMistakes: [
      'Forgetting shared mailboxes don\'t need a license unless they exceed storage/feature thresholds',
      'Misconfiguring SPF records, causing legitimate mail to be marked as spam',
      'Not checking message trace before assuming a mail issue is a user error',
      'Creating overly broad transport rules that unintentionally intercept unrelated mail',
    ],
    nextTopics: ['microsoft-365', 'azure-ad'],
  },

  sharepoint: {
    overview: 'SharePoint is Microsoft\'s web-based platform for document management, collaboration, and intranet sites, tightly integrated with Teams and OneDrive. IT Support and admins are often responsible for site permissions, storage governance, and troubleshooting sync issues.',
    checklist: [
      { id: 'c1', label: 'Understand SharePoint sites, libraries, and permission levels', done: false },
      { id: 'c2', label: 'Know the relationship between SharePoint, Teams, and OneDrive', done: false },
      { id: 'c3', label: 'Can create a site and configure library permissions', done: false },
      { id: 'c4', label: 'Understand versioning and check-out/check-in for documents', done: false },
      { id: 'c5', label: 'Can troubleshoot a OneDrive/SharePoint sync client issue', done: false },
    ],
    documentationLinks: [
      { id: 'ms-sp-docs', label: 'Microsoft Learn — SharePoint documentation', url: 'https://learn.microsoft.com/en-us/sharepoint/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Microsoft 365 Developer Program sandbox', url: 'https://developer.microsoft.com/en-us/microsoft-365/dev-program', type: 'tool' },
    ],
    miniProjects: [
      'Build a SharePoint site with document libraries and department-specific permission groups',
      'Enable versioning and test recovering a previous version of a document',
      'Diagnose and fix a simulated OneDrive sync conflict',
    ],
    interviewQuestions: [
      'What is the relationship between a Microsoft Team and its underlying SharePoint site?',
      'How do SharePoint permission levels differ from simple "view/edit" access?',
      'How would you troubleshoot a user whose OneDrive/SharePoint sync is stuck?',
      'What is document versioning and why is it useful?',
      'What is the difference between a SharePoint site and a library?',
    ],
    commonMistakes: [
      'Granting broad "Edit" access at the site level instead of scoping permissions to specific libraries',
      'Not enabling versioning, losing the ability to recover from accidental overwrites',
      'Ignoring sync client conflict errors instead of resolving the underlying cause',
      'Assuming deleting a Team also fully removes its SharePoint content immediately',
    ],
    nextTopics: ['microsoft-365', 'onedrive'],
  },

  onedrive: {
    overview: 'OneDrive is Microsoft\'s cloud file storage and sync service, giving users access to their files across devices and enabling collaboration. Supporting OneDrive — sync issues, storage quotas, sharing settings — is one of the most common day-to-day IT Support tickets in Microsoft 365 environments.',
    checklist: [
      { id: 'c1', label: 'Understand how OneDrive sync client works (Known Folder Move, selective sync)', done: false },
      { id: 'c2', label: 'Can troubleshoot common sync errors and conflicts', done: false },
      { id: 'c3', label: 'Know how to manage sharing and external sharing settings', done: false },
      { id: 'c4', label: 'Understand storage quotas and how to check usage', done: false },
      { id: 'c5', label: 'Can restore a previous file version or recover deleted files', done: false },
    ],
    documentationLinks: [
      { id: 'ms-onedrive-docs', label: 'Microsoft Learn — OneDrive documentation', url: 'https://learn.microsoft.com/en-us/onedrive/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Microsoft 365 Developer Program sandbox', url: 'https://developer.microsoft.com/en-us/microsoft-365/dev-program', type: 'tool' },
    ],
    miniProjects: [
      'Configure Known Folder Move for Desktop/Documents on a test machine',
      'Reproduce and resolve a OneDrive sync conflict (edit the same file offline on two devices)',
      'Set organization-wide external sharing restrictions and test the effect',
    ],
    interviewQuestions: [
      'What is Known Folder Move and why is it useful for endpoint backup?',
      'How would you troubleshoot a user whose OneDrive is stuck "processing changes"?',
      'What is the difference between OneDrive for Business and personal OneDrive?',
      'How do you recover a file a user accidentally deleted from OneDrive?',
      'What controls exist to restrict external file sharing?',
    ],
    commonMistakes: [
      'Not distinguishing between a sync issue on the client and a permissions issue in the cloud',
      'Leaving external sharing wide open by default, creating data leakage risk',
      'Assuming files are safe once "synced" without understanding version history and recycle bin retention',
      'Ignoring OneDrive storage quota warnings until sync silently stops working',
    ],
    nextTopics: ['sharepoint', 'microsoft-365'],
  },

  'azure-ad': {
    overview: 'Azure AD (now Microsoft Entra ID) is Microsoft\'s cloud-based identity and access management service, handling authentication and authorization for Microsoft 365, Azure, and thousands of third-party SaaS apps via SSO. It is the identity backbone of modern hybrid and cloud-first organizations.',
    checklist: [
      { id: 'c1', label: 'Understand the difference between on-prem AD and Azure AD / Entra ID', done: false },
      { id: 'c2', label: 'Know what Azure AD Connect / Entra Connect does (hybrid sync)', done: false },
      { id: 'c3', label: 'Can configure MFA and basic Conditional Access policies', done: false },
      { id: 'c4', label: 'Understand app registrations and enterprise apps at a high level', done: false },
      { id: 'c5', label: 'Can create and manage users/groups in the Entra admin center', done: false },
    ],
    documentationLinks: [
      { id: 'ms-entra-docs', label: 'Microsoft Learn — Microsoft Entra ID documentation', url: 'https://learn.microsoft.com/en-us/entra/identity/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Microsoft Learn — Entra ID learning paths', url: 'https://learn.microsoft.com/en-us/training/', type: 'course' },
    ],
    miniProjects: [
      'Set up a free Azure/Entra tenant and configure MFA for a test user',
      'Build a Conditional Access policy requiring MFA for logins outside a trusted location',
      'Configure hybrid identity sync in a lab (on-prem AD + Entra Connect simulation)',
    ],
    interviewQuestions: [
      'What is the difference between on-premises Active Directory and Azure AD / Entra ID?',
      'What does Azure AD Connect (Entra Connect) do?',
      'What is Conditional Access and how does it differ from basic MFA?',
      'What is an app registration and why would an app need one?',
      'How would you troubleshoot a user who can\'t sign in due to a Conditional Access block?',
    ],
    commonMistakes: [
      'Assuming Azure AD is "the same as" on-prem AD with a web UI — it is a fundamentally different, flat identity model (no OUs/GPOs)',
      'Misconfiguring Conditional Access and locking out all admins simultaneously',
      'Not excluding a break-glass emergency account from strict Conditional Access policies',
      'Confusing Azure AD (identity) with Azure (the cloud infrastructure platform)',
    ],
    nextTopics: ['active-directory', 'microsoft-365', 'iam'],
  },

  'virtualization-fundamentals': {
    overview: 'Virtualization Fundamentals covers how a single physical machine can run multiple isolated operating systems (VMs) using a hypervisor. It underpins cloud computing, server consolidation, and lab/testing environments, making it essential knowledge before diving into specific tools like Hyper-V, VMware, or Docker.',
    checklist: [
      { id: 'c1', label: 'Understand the difference between Type 1 and Type 2 hypervisors', done: false },
      { id: 'c2', label: 'Know how virtual CPUs, memory, and storage are allocated from host resources', done: false },
      { id: 'c3', label: 'Understand virtual networking basics (NAT, bridged, host-only)', done: false },
      { id: 'c4', label: 'Have created and configured a VM from scratch', done: false },
      { id: 'c5', label: 'Understand snapshots and their tradeoffs', done: false },
    ],
    documentationLinks: [
      { id: 'vmware-glossary', label: 'VMware — What is virtualization?', url: 'https://www.vmware.com/topics/virtualization', type: 'article' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'VirtualBox hands-on labs', url: 'https://www.virtualbox.org/wiki/Documentation', type: 'documentation' },
    ],
    miniProjects: [
      'Install a Type 2 hypervisor and create VMs running two different operating systems',
      'Configure bridged, NAT, and host-only networking and compare connectivity for each',
      'Take a snapshot, make destructive changes to a VM, and roll back',
    ],
    interviewQuestions: [
      'What is the difference between a Type 1 and Type 2 hypervisor?',
      'How is virtualization different from containerization?',
      'What is a snapshot and what are the risks of leaving them applied long-term?',
      'How does virtual networking (NAT vs bridged) affect a VM\'s connectivity?',
      'What resources does a hypervisor need to allocate to run a VM?',
    ],
    commonMistakes: [
      'Confusing virtualization (full OS isolation via hypervisor) with containerization (shared kernel, process isolation)',
      'Leaving snapshots applied indefinitely, causing storage bloat and performance degradation',
      'Over-allocating vCPUs/RAM beyond what the host can actually support',
      'Choosing the wrong virtual network mode and being confused why a VM can\'t reach the internet or LAN',
    ],
    nextTopics: ['hyper-v', 'vmware', 'docker'],
  },

  'hyper-v': {
    overview: 'Hyper-V is Microsoft\'s native Type 1 hypervisor, built into Windows Server and Windows 10/11 Pro. It is widely used in Windows-centric shops for running virtual machines without needing a third-party hypervisor, and is a common skill requirement for Windows-focused sysadmin roles.',
    checklist: [
      { id: 'c1', label: 'Can enable Hyper-V and create a virtual machine', done: false },
      { id: 'c2', label: 'Understand Hyper-V virtual switches (external, internal, private)', done: false },
      { id: 'c3', label: 'Know the difference between Generation 1 and Generation 2 VMs', done: false },
      { id: 'c4', label: 'Have used checkpoints (snapshots) and understand their limitations', done: false },
      { id: 'c5', label: 'Can manage Hyper-V VMs via PowerShell', done: false },
    ],
    documentationLinks: [
      { id: 'ms-hyperv-docs', label: 'Microsoft Learn — Hyper-V documentation', url: 'https://learn.microsoft.com/en-us/virtualization/hyper-v-on-windows/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Microsoft Learn — Hyper-V learning path', url: 'https://learn.microsoft.com/en-us/training/', type: 'course' },
    ],
    miniProjects: [
      'Enable Hyper-V on Windows and build a lab with two VMs on an internal virtual switch',
      'Automate VM creation and configuration with PowerShell (New-VM, Set-VMMemory)',
      'Configure a Generation 2 VM with Secure Boot and compare it to a Generation 1 VM',
    ],
    interviewQuestions: [
      'What is the difference between an external, internal, and private virtual switch in Hyper-V?',
      'What is the difference between Generation 1 and Generation 2 VMs?',
      'What are checkpoints and why are they discouraged for long-term production use?',
      'How would you migrate a VM between two Hyper-V hosts?',
      'What are the prerequisites (BIOS/CPU) for enabling Hyper-V?',
    ],
    commonMistakes: [
      'Using a checkpoint as a substitute for a real backup strategy',
      'Choosing the wrong virtual switch type and being unable to reach the network from a VM',
      'Not allocating dynamic memory appropriately, leading to host resource contention',
      'Forgetting Hyper-V and other Type-2 hypervisors (like VirtualBox) generally cannot run side-by-side without conflicts',
    ],
    nextTopics: ['windows-server', 'virtualbox', 'vmware'],
  },

  virtualbox: {
    overview: 'VirtualBox is a free, cross-platform Type 2 hypervisor widely used for personal labs, testing, and learning. It is often the first virtualization tool IT beginners use because it is free, runs on Windows/macOS/Linux, and is simple enough to get a VM running in minutes.',
    checklist: [
      { id: 'c1', label: 'Can install VirtualBox and create a VM from an ISO', done: false },
      { id: 'c2', label: 'Understand VirtualBox networking modes (NAT, Bridged, Host-only, Internal)', done: false },
      { id: 'c3', label: 'Have installed Guest Additions for better performance/integration', done: false },
      { id: 'c4', label: 'Can create and manage snapshots', done: false },
      { id: 'c5', label: 'Know how to configure shared folders between host and guest', done: false },
    ],
    documentationLinks: [
      { id: 'vbox-docs', label: 'VirtualBox User Manual', url: 'https://www.virtualbox.org/wiki/Documentation', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'VirtualBox official downloads and guides', url: 'https://www.virtualbox.org/', type: 'tool' },
    ],
    miniProjects: [
      'Build a lab with 2-3 VMs (e.g. a Linux server, a Windows client) on an internal network',
      'Install Guest Additions and configure a shared folder for file transfer',
      'Practice snapshot workflows: baseline snapshot, break the VM, restore',
    ],
    interviewQuestions: [
      'What is the difference between NAT and Bridged networking in VirtualBox?',
      'What do Guest Additions provide that a default VM install doesn\'t have?',
      'How would you set up two VMs to communicate with each other but not the internet?',
      'What are the tradeoffs of running VirtualBox versus a Type 1 hypervisor?',
      'How do snapshots in VirtualBox work?',
    ],
    commonMistakes: [
      'Forgetting to install Guest Additions, resulting in poor resolution, performance, and no shared clipboard',
      'Using NAT networking when VMs need to talk to each other directly (should use Internal Network instead)',
      'Allocating more RAM/CPU to VMs than the host machine can spare',
      'Losing track of accumulated snapshots, causing large and confusing disk usage',
    ],
    nextTopics: ['virtualization-fundamentals', 'vmware', 'linux-fundamentals'],
  },

  vmware: {
    overview: 'VMware (ESXi, vSphere, Workstation) is the dominant enterprise virtualization platform, used to run and manage large-scale VM infrastructure in data centers. Enterprise Sysadmin and Infrastructure roles frequently require VMware experience, making it a high-value skill beyond entry-level IT Support.',
    checklist: [
      { id: 'c1', label: 'Understand the difference between VMware Workstation, ESXi, and vSphere/vCenter', done: false },
      { id: 'c2', label: 'Can create and manage VMs in Workstation or a free ESXi trial', done: false },
      { id: 'c3', label: 'Understand vMotion and its role in live migration', done: false },
      { id: 'c4', label: 'Know the basics of VMware networking (vSwitches, port groups)', done: false },
      { id: 'c5', label: 'Understand VMware snapshot behavior and best practices', done: false },
    ],
    documentationLinks: [
      { id: 'vmware-docs', label: 'VMware Technical Documentation', url: 'https://docs.vmware.com/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'VMware Hands-on Labs (free trial labs)', url: 'https://labs.hol.vmware.com/', type: 'tool' },
    ],
    miniProjects: [
      'Install VMware Workstation Player and build a 2-VM lab environment',
      'Deploy ESXi in a nested-virtualization lab and connect it to vCenter (evaluation license)',
      'Practice a vMotion-style live migration scenario in the VMware Hands-on Labs',
    ],
    interviewQuestions: [
      'What is the difference between ESXi and vCenter?',
      'What is vMotion and what problem does it solve?',
      'How does VMware networking (vSwitches/port groups) differ from a physical switch?',
      'What are the risks of leaving a VMware snapshot active for a long time?',
      'How would you plan resource allocation across multiple VMs on one ESXi host?',
    ],
    commonMistakes: [
      'Confusing ESXi (the bare-metal hypervisor) with vCenter (the centralized management tool)',
      'Leaving snapshots active for weeks, causing performance issues and disk bloat',
      'Not planning for host resource oversubscription, causing VM performance problems under load',
      'Ignoring VMware Tools installation, missing driver and integration benefits',
    ],
    nextTopics: ['virtualization-fundamentals', 'hyper-v', 'cloud-networking'],
  },

  'docker-compose': {
    overview: 'Docker Compose is a tool for defining and running multi-container Docker applications using a single YAML file. It turns a collection of docker run commands into a reproducible, version-controlled configuration — essential for local development environments and small-scale deployments.',
    checklist: [
      { id: 'c1', label: 'Can write a docker-compose.yml defining multiple services', done: false },
      { id: 'c2', label: 'Understand service dependencies (depends_on) and networking between services', done: false },
      { id: 'c3', label: 'Know how to define and mount volumes in Compose', done: false },
      { id: 'c4', label: 'Can use environment variables and .env files in Compose', done: false },
      { id: 'c5', label: 'Have brought up, scaled, and torn down a Compose stack', done: false },
    ],
    documentationLinks: [
      { id: 'compose-docs', label: 'Docker Compose documentation', url: 'https://docs.docker.com/compose/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Docker Labs — Compose tutorials', url: 'https://docker-labs.github.io/', type: 'course' },
    ],
    miniProjects: [
      'Build a docker-compose.yml with a web app, database, and reverse proxy',
      'Add a .env file to parameterize ports and credentials across environments',
      'Configure named volumes so database data persists across docker compose down/up cycles',
    ],
    interviewQuestions: [
      'What problem does Docker Compose solve compared to plain docker run commands?',
      'How does depends_on affect service startup order, and what does it NOT guarantee?',
      'How do services in the same Compose file communicate with each other?',
      'What is the difference between a named volume and a bind mount in Compose?',
      'How would you override configuration for different environments (dev vs prod) in Compose?',
    ],
    commonMistakes: [
      'Assuming depends_on waits for a service to be "ready" rather than just "started"',
      'Hardcoding secrets directly in docker-compose.yml instead of using .env or secrets management',
      'Not using named volumes for databases, causing data loss on container recreation',
      'Committing docker-compose.override.yml files that contain machine-specific settings',
    ],
    nextTopics: ['docker', 'kubernetes'],
  },

  kubernetes: {
    overview: 'Kubernetes (K8s) is the industry-standard container orchestration platform, automating the deployment, scaling, and management of containerized applications across clusters of machines. It is a core skill for DevOps and Cloud Engineering roles and one of the most requested skills in senior infrastructure job postings.',
    checklist: [
      { id: 'c1', label: 'Understand core objects: Pod, Deployment, Service, Namespace', done: false },
      { id: 'c2', label: 'Can write and apply a basic Deployment and Service YAML manifest', done: false },
      { id: 'c3', label: 'Understand how Services expose Pods (ClusterIP, NodePort, LoadBalancer)', done: false },
      { id: 'c4', label: 'Know how ConfigMaps and Secrets manage configuration', done: false },
      { id: 'c5', label: 'Comfortable using kubectl for day-to-day cluster interaction', done: false },
      { id: 'c6', label: 'Understand the role of the control plane vs worker nodes', done: false },
    ],
    documentationLinks: [
      { id: 'k8s-docs', label: 'Kubernetes official documentation', url: 'https://kubernetes.io/docs/home/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Killercoda — interactive Kubernetes scenarios', url: 'https://killercoda.com/', type: 'article' },
      { id: 'p2', label: 'Kubernetes.io — Learn Kubernetes Basics interactive tutorial', url: 'https://kubernetes.io/docs/tutorials/kubernetes-basics/', type: 'course' },
    ],
    miniProjects: [
      'Set up a local cluster with minikube or kind and deploy a simple app',
      'Write a Deployment + Service manifest and scale it with kubectl scale',
      'Use a ConfigMap and Secret to externalize configuration from a deployed app',
      'Deploy a multi-tier app (frontend + backend + database) using separate manifests',
    ],
    interviewQuestions: [
      'What is the difference between a Pod, a Deployment, and a Service?',
      'How does Kubernetes handle a Pod crashing?',
      'What is the difference between a ClusterIP, NodePort, and LoadBalancer Service?',
      'What is a ConfigMap and how does it differ from a Secret?',
      'What is the role of the control plane versus a worker node?',
      'How would you debug a Pod stuck in CrashLoopBackOff?',
    ],
    commonMistakes: [
      'Deploying bare Pods directly instead of using a Deployment, losing self-healing and rollout capabilities',
      'Not setting resource requests/limits, letting one Pod starve others on the same node',
      'Storing secrets as plain ConfigMaps instead of using Kubernetes Secrets (or better, a secrets manager)',
      'Assuming kubectl delete pod actually removes a Deployment-managed Pod permanently — it gets recreated',
    ],
    nextTopics: ['docker', 'docker-compose', 'aws'],
  },
}
