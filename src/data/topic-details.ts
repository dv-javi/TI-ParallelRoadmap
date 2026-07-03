import type { Topic } from '@/types'

/**
 * Partial-topic overrides with rich detail-page content.
 * Merged on top of the seed data in topics.ts via the spread operator.
 * Only the most important early-roadmap topics are authored here;
 * the rest render an "outline" state until content is added later.
 */
export const TOPIC_DETAILS: Partial<Record<string, Partial<Topic>>> = {
  'tcp-ip': {
    overview:
      'TCP/IP (Transmission Control Protocol / Internet Protocol) is the foundational suite of communication protocols used to interconnect network devices on the internet and private networks. Understanding it deeply is the single most important networking topic for any IT career.',
    concepts: [
      'IP addressing and subnetting',
      'TCP three-way handshake (SYN / SYN-ACK / ACK)',
      'UDP — connectionless alternative to TCP',
      'Ports and sockets',
      'ICMP — ping and traceroute',
      'ARP — mapping IP addresses to MAC addresses',
      'Routing fundamentals — how packets find their destination',
    ],
    theory:
      'TCP/IP is actually a suite of many protocols. The two most important are IP (which handles logical addressing and routing) and TCP (which provides reliable, ordered, error-checked delivery). IP is connectionless — each packet can take a different route. TCP sits on top of IP and adds connection state, sequencing, and retransmission. The classic three-way handshake establishes a connection: the client sends SYN, the server responds SYN-ACK, and the client confirms with ACK. UDP is the alternative when speed matters more than reliability (video streaming, DNS queries, games).',
    realExamples: [
      'When you open a website, your browser establishes a TCP connection to port 443 of the server via the three-way handshake',
      'DNS queries use UDP port 53 for speed; TCP port 53 for zone transfers',
      'A ping command sends ICMP Echo Request packets and waits for Echo Reply to measure round-trip time',
      'traceroute (tracert on Windows) sends packets with incrementing TTL values to map the path to a destination',
    ],
    interviewQuestions: [
      'Explain the TCP three-way handshake step by step.',
      'What is the difference between TCP and UDP? When would you use each?',
      'What is the purpose of a port number?',
      'What happens when you type a URL into a browser and press Enter?',
      'What is ARP and when is it used?',
      'What does TTL (Time To Live) do in an IP packet?',
    ],
    commands: [
      'ping 8.8.8.8                    # Test connectivity to Google DNS',
      'tracert google.com              # Trace route on Windows',
      'traceroute google.com           # Trace route on Linux/macOS',
      'netstat -an                     # Show active connections and ports',
      'ss -tulpn                       # Linux: show listening sockets',
      'ipconfig /all                   # Windows: show all adapter info',
      'ip addr show                    # Linux: show IP addresses',
      'arp -a                          # Show ARP cache',
      'nslookup google.com             # DNS lookup',
      'Wireshark filter: tcp.flags.syn==1 and tcp.flags.ack==0   # Capture SYN packets',
    ],
    documentationLinks: [
      { id: 'rfc793', label: 'RFC 793 — TCP specification', url: 'https://www.rfc-editor.org/rfc/rfc793', type: 'documentation' },
      { id: 'rfc791', label: 'RFC 791 — IP specification', url: 'https://www.rfc-editor.org/rfc/rfc791', type: 'documentation' },
      { id: 'cisco-tcp', label: 'Cisco: TCP/IP Overview', url: 'https://www.cisco.com/c/en/us/support/docs/ip/routing-information-protocol-rip/13769-5.html', type: 'article' },
    ],
    videoLinks: [
      { id: 'prof-messer-tcp', label: 'Professor Messer — TCP/IP Basics', url: 'https://www.professormesser.com', type: 'video' },
      { id: 'networkchuck-tcp', label: 'NetworkChuck — TCP/IP Explained', url: 'https://www.youtube.com/@NetworkChuck', type: 'video' },
    ],
    checklist: [
      { id: 'c1', label: 'Can explain TCP vs UDP differences without notes', done: false },
      { id: 'c2', label: 'Have performed a Wireshark capture of a three-way handshake', done: false },
      { id: 'c3', label: 'Can subnet a /24 network into /26 subnets manually', done: false },
      { id: 'c4', label: 'Ran traceroute and explained each hop', done: false },
      { id: 'c5', label: 'Know common port numbers by memory (22, 25, 53, 80, 443...)', done: false },
    ],
    quiz: [
      { id: 'q1', question: 'Which protocol provides reliable, ordered delivery of data?', options: ['UDP', 'TCP', 'ICMP', 'ARP'], correctIndex: 1, explanation: 'TCP (Transmission Control Protocol) provides connection-oriented, reliable delivery with sequencing, acknowledgment, and retransmission.' },
      { id: 'q2', question: 'What are the steps of the TCP three-way handshake in order?', options: ['SYN → ACK → SYN-ACK', 'SYN → SYN-ACK → ACK', 'ACK → SYN → SYN-ACK', 'SYN-ACK → SYN → ACK'], correctIndex: 1, explanation: 'Client sends SYN, server responds SYN-ACK, client confirms with ACK.' },
      { id: 'q3', question: 'DNS queries typically use which protocol and port?', options: ['TCP port 80', 'TCP port 443', 'UDP port 53', 'UDP port 67'], correctIndex: 2, explanation: 'DNS uses UDP port 53 for standard queries because speed matters more than guaranteed delivery. TCP port 53 is used for zone transfers.' },
      { id: 'q4', question: 'What is the purpose of ARP?', options: ['Assign IP addresses dynamically', 'Map IP addresses to MAC addresses', 'Route packets between networks', 'Translate domain names to IP addresses'], correctIndex: 1, explanation: 'ARP (Address Resolution Protocol) maps a known IP address to the corresponding MAC (hardware) address on the local network.' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Cisco Skills For All — Networking Basics', url: 'https://skillsforall.com', type: 'course' },
      { id: 'p2', label: 'Wireshark practice captures — Wireshark Wiki SampleCaptures', url: 'https://wiki.wireshark.org/SampleCaptures', type: 'article' },
    ],
    miniProjects: [
      'Capture and annotate a full TCP three-way handshake with Wireshark',
      'Build a subnetting cheat sheet covering /24 through /30',
      'Set up two VMs on a virtual network and troubleshoot connectivity using ping, traceroute, and netstat',
    ],
    commonMistakes: [
      'Confusing TCP (reliable, connection-oriented) with UDP (fast, connectionless) and picking the wrong one for the job',
      'Assuming ping success means every service on a host is reachable — ICMP being blocked or allowed says nothing about a specific TCP port',
      'Not understanding that IP handles addressing/routing while TCP handles reliability — treating "TCP/IP" as one monolithic thing',
      'Forgetting that firewalls can block ICMP even when the underlying service is running fine',
    ],
    nextTopics: ['osi-model', 'subnetting', 'dns'],
  },

  dns: {
    overview:
      'DNS (Domain Name System) is the "phone book" of the internet — it translates human-friendly domain names like google.com into IP addresses that computers use to route traffic. Understanding DNS is essential for IT Support, system administration, and cloud engineering.',
    concepts: [
      'DNS hierarchy — root, TLD, authoritative name servers',
      'A, AAAA, CNAME, MX, TXT, NS, PTR records',
      'Recursive vs iterative resolution',
      'TTL (Time to Live) and caching',
      'Forward vs reverse DNS lookup',
      'DNS zones and zone transfers',
      'DNSSEC basics',
    ],
    theory:
      'When you type a URL, your system first checks its local DNS cache. If not found, it queries your configured DNS resolver (usually your ISP or 8.8.8.8). The resolver performs a recursive lookup: it asks a root server which TLD server to ask, then the TLD server points to the authoritative name server for the domain, which returns the final answer. Results are cached by TTL duration to reduce load.',
    realExamples: [
      'nslookup google.com returns the A records (IPv4 addresses) for google.com',
      'An MX record tells mail servers where to deliver email for a domain',
      'A CNAME record (alias) points one domain name to another — e.g., www.example.com → example.com',
      'A PTR record enables reverse DNS lookups — IP address → hostname, commonly used in spam filtering',
      'A low TTL (e.g. 300 seconds) lets you change DNS quickly during a migration',
    ],
    interviewQuestions: [
      'What is the difference between an A record and a CNAME record?',
      'Explain what happens step-by-step when you resolve a domain name.',
      'What is TTL and why does it matter when updating DNS records?',
      'What is the difference between forward and reverse DNS?',
      'What port does DNS use and why?',
      'How would you troubleshoot a DNS resolution failure?',
    ],
    commands: [
      'nslookup google.com                    # Basic DNS lookup',
      'nslookup -type=MX gmail.com            # Query MX records',
      'nslookup -type=TXT google.com          # Query TXT records',
      'nslookup google.com 8.8.8.8            # Use specific DNS server',
      'dig google.com                         # Detailed DNS lookup (Linux)',
      'dig +short google.com                  # Short output',
      'dig -x 8.8.8.8                         # Reverse DNS lookup',
      'ipconfig /flushdns                     # Flush DNS cache (Windows)',
      'sudo systemd-resolve --flush-caches    # Flush cache (Linux systemd)',
      'Get-DnsClientCache                     # Show DNS cache (PowerShell)',
    ],
    checklist: [
      { id: 'c1', label: 'Can explain all 7 common DNS record types from memory', done: false },
      { id: 'c2', label: 'Have configured a DNS zone in Windows Server or BIND', done: false },
      { id: 'c3', label: 'Understand the full recursive resolution process', done: false },
      { id: 'c4', label: 'Have used nslookup and dig to troubleshoot DNS', done: false },
      { id: 'c5', label: 'Know how to flush the DNS cache on Windows and Linux', done: false },
    ],
    quiz: [
      { id: 'q1', question: 'Which DNS record type maps a domain name to an IPv4 address?', options: ['AAAA', 'MX', 'A', 'CNAME'], correctIndex: 2, explanation: 'An A record maps a hostname to an IPv4 address. AAAA maps to IPv6. MX is for mail. CNAME is an alias.' },
      { id: 'q2', question: 'What does TTL stand for in DNS?', options: ['Time To Load', 'Transfer to Lookup', 'Time To Live', 'Transfer Table Level'], correctIndex: 2, explanation: 'TTL (Time To Live) specifies how long a DNS record may be cached by resolvers before they must query again.' },
      { id: 'q3', question: 'What type of DNS record would you use to redirect one domain to another?', options: ['A', 'MX', 'PTR', 'CNAME'], correctIndex: 3, explanation: 'A CNAME (Canonical Name) record is an alias that points one domain name to another.' },
      { id: 'q4', question: 'Which command is used to flush the DNS cache on Windows?', options: ['ipconfig /release', 'ipconfig /flushdns', 'netsh dns flush', 'arp -d'], correctIndex: 1, explanation: 'ipconfig /flushdns clears the Windows DNS resolver cache. The equivalent on Linux is systemd-resolve --flush-caches.' },
    ],
    documentationLinks: [
      { id: 'iana-dns', label: 'IANA — Root Zone Database', url: 'https://www.iana.org/domains/root/db', type: 'documentation' },
      { id: 'cf-dns-learning', label: 'Cloudflare Learning — What is DNS?', url: 'https://www.cloudflare.com/learning/dns/what-is-dns/', type: 'article' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'DNSimple — DNS record playground', url: 'https://dnsimple.com', type: 'article' },
      { id: 'p2', label: 'Cisco Skills For All — Network Fundamentals', url: 'https://skillsforall.com', type: 'course' },
    ],
    miniProjects: [
      'Register a free subdomain and configure A, CNAME, MX and TXT records manually',
      'Set up a local BIND9 or Windows DNS server and resolve internal hostnames',
      'Write a script that resolves a list of domains and reports their TTLs',
    ],
    commonMistakes: [
      'Editing a DNS record and expecting it to propagate instantly, ignoring TTL caching',
      'Confusing a CNAME with an A record — CNAME cannot coexist with other records on the same name',
      'Not lowering TTL before a planned migration, causing a slow cutover',
      'Forgetting that DNS uses UDP port 53 for lookups but TCP port 53 for zone transfers and large responses',
    ],
    nextTopics: ['dhcp', 'tcp-ip', 'vpn'],
  },

  'active-directory': {
    overview:
      'Active Directory (AD) is Microsoft\'s directory service for managing users, computers, groups, and policies in a Windows domain environment. It is the core of virtually every enterprise Windows network and one of the most important skills for IT Support and System Administration roles.',
    concepts: [
      'Domain, Forest, Tree — the AD hierarchy',
      'Organizational Units (OUs) for grouping objects',
      'Users, Groups, and Computers objects',
      'Group Policy Objects (GPOs) for enforcing settings',
      'Domain Controllers (DCs) — primary and replica',
      'LDAP — the protocol AD uses under the hood',
      'Kerberos authentication — how AD authenticates users',
      'AD Sites and Subnets — optimizing replication',
      'FSMO roles — the five single-master operations',
    ],
    theory:
      'AD uses a hierarchical, distributed database stored on Domain Controllers. A domain is a logical grouping of network objects. Multiple domains form a tree, and multiple trees form a forest. OUs are containers within a domain used to organize objects and apply Group Policy. GPOs are linked to OUs, Sites, or the domain, and they enforce configuration — from password policies to software deployment. Authentication uses Kerberos tickets: users authenticate once to the DC and receive a TGT (Ticket-Granting Ticket) used to access resources without re-entering credentials.',
    realExamples: [
      'Creating a user account in ADUC (Active Directory Users and Computers) and adding them to a department OU',
      'Applying a GPO to disable USB storage for all computers in the Finance OU',
      'Using AD Groups to control who can access a shared folder: NTFS permissions + AD Security Group',
      'Resetting a user password and unlocking their account via ADUC or PowerShell',
      'Joining a Windows 10 workstation to the domain via System > Domain Settings',
    ],
    interviewQuestions: [
      'What is the difference between a User Account and a Computer Account in AD?',
      'What is the difference between a Security Group and a Distribution Group?',
      'How does Group Policy work? What is the order of precedence (LSDOU)?',
      'What is an OU and how is it different from a Group?',
      'Explain what happens when a user logs into a domain-joined computer.',
      'What are the five FSMO roles and what does each do?',
      'How would you troubleshoot a user unable to log into the domain?',
    ],
    commands: [
      '# PowerShell Active Directory commands',
      'Get-ADUser -Identity jsmith                    # Get user info',
      'Get-ADUser -Filter * -SearchBase "OU=IT,DC=corp,DC=local"  # List OU users',
      'New-ADUser -Name "John Smith" -SamAccountName jsmith -Enabled $true',
      'Set-ADAccountPassword -Identity jsmith -Reset',
      'Unlock-ADAccount -Identity jsmith             # Unlock locked account',
      'Get-ADGroupMember "Domain Admins"             # List group members',
      'Add-ADGroupMember "IT-Staff" -Members jsmith  # Add user to group',
      'Get-ADComputer -Filter * | Select Name         # List all computers',
      'gpresult /r                                   # Show applied GPOs for current user',
      'gpupdate /force                               # Force Group Policy refresh',
    ],
    checklist: [
      { id: 'c1', label: 'Have created users, groups, and OUs in ADUC', done: false },
      { id: 'c2', label: 'Have created and linked a Group Policy Object', done: false },
      { id: 'c3', label: 'Can reset passwords and unlock accounts via PowerShell', done: false },
      { id: 'c4', label: 'Have joined a workstation to a domain', done: false },
      { id: 'c5', label: 'Understand the GPO LSDOU precedence order', done: false },
      { id: 'c6', label: 'Have run gpresult to view applied policies', done: false },
    ],
    quiz: [
      { id: 'q1', question: 'What does OU stand for in Active Directory?', options: ['Operating Unit', 'Organizational Unit', 'Object Utility', 'Origin Upstream'], correctIndex: 1, explanation: 'An Organizational Unit (OU) is a container within a domain used to organize objects (users, computers, groups) and apply Group Policy.' },
      { id: 'q2', question: 'What is the LSDOU GPO precedence order (last listed wins)?', options: ['Domain → Site → Local → OU', 'Local → Site → Domain → OU', 'OU → Domain → Site → Local', 'Site → Local → OU → Domain'], correctIndex: 1, explanation: 'GPOs apply in this order: Local, Site, Domain, OU (LSDOU). The last one to apply wins (OU overrides Domain).' },
      { id: 'q3', question: 'Which authentication protocol does Active Directory use?', options: ['NTLM', 'OAuth', 'Kerberos', 'RADIUS'], correctIndex: 2, explanation: 'Active Directory primarily uses Kerberos v5 for authentication. NTLM is the older fallback protocol.' },
    ],
    documentationLinks: [
      { id: 'ms-ad-docs', label: 'Microsoft Learn — Active Directory Domain Services', url: 'https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/active-directory-domain-services', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Microsoft Learn — AD DS learning path', url: 'https://learn.microsoft.com/en-us/training/', type: 'course' },
    ],
    miniProjects: [
      'Deploy a lab domain controller in a VM and create an OU structure for a fictional company',
      'Build a GPO that maps a network drive and restricts Control Panel access for one OU',
      'Automate bulk user creation from a CSV using PowerShell and New-ADUser',
    ],
    commonMistakes: [
      'Applying GPOs directly to the domain root instead of scoping them to the right OU, affecting unintended users',
      'Forgetting to run gpupdate /force and assuming a new policy failed when it just has not refreshed yet',
      'Granting "Domain Admins" membership for routine tasks instead of using delegated permissions',
      'Not understanding GPO precedence (LSDOU) and being confused when a stricter policy overrides an expected setting',
    ],
    nextTopics: ['group-policy', 'windows-server', 'azure-ad'],
  },

  docker: {
    overview:
      'Docker is a platform for developing, shipping, and running applications in containers. Containers package an application and its dependencies together, ensuring it runs the same way anywhere. Docker is a foundational skill for modern DevOps and cloud engineering.',
    concepts: [
      'Images vs Containers — the key distinction',
      'Dockerfile — building custom images',
      'Docker Hub and container registries',
      'Docker Compose — multi-container applications',
      'Volumes — persisting data',
      'Networks — container-to-container communication',
      'Port mapping — exposing container services to the host',
      'Layer caching — building images efficiently',
    ],
    theory:
      'A Docker image is a read-only blueprint created from a Dockerfile. A container is a running instance of an image — isolated, lightweight, and reproducible. Images are built in layers; each Dockerfile instruction adds a layer. Docker uses Linux kernel features (namespaces, cgroups) to isolate containers from each other and the host. Docker Compose lets you define multi-container apps in a YAML file and bring them up with a single command.',
    realExamples: [
      'docker run -d -p 80:80 nginx — starts an Nginx container mapping host port 80 to container port 80',
      'A multi-stage Dockerfile builds a React app in a Node image, then copies the output into a minimal Nginx image',
      'docker-compose.yml defining a web app + PostgreSQL database that can be started with docker compose up',
      'A volume mount (-v ./data:/data) persists a database across container restarts',
    ],
    interviewQuestions: [
      'What is the difference between a Docker image and a container?',
      'How does Docker differ from a virtual machine?',
      'What is the purpose of a Dockerfile?',
      'How do containers communicate with each other in Docker?',
      'What is the difference between CMD and ENTRYPOINT in a Dockerfile?',
      'How do you persist data in Docker?',
    ],
    commands: [
      'docker pull nginx                           # Pull image from registry',
      'docker run -d -p 80:80 --name web nginx     # Run container detached',
      'docker ps                                   # List running containers',
      'docker ps -a                                # List all containers',
      'docker logs web                             # View container logs',
      'docker exec -it web bash                    # Shell into running container',
      'docker stop web && docker rm web            # Stop and remove',
      'docker build -t myapp:1.0 .                 # Build image from Dockerfile',
      'docker images                               # List local images',
      'docker rmi myapp:1.0                        # Remove image',
      'docker volume ls                            # List volumes',
      'docker compose up -d                        # Start all services (detached)',
      'docker compose down                         # Stop and remove services',
      'docker stats                                # Live resource usage',
      'docker system prune -a                      # Remove all unused resources',
    ],
    checklist: [
      { id: 'c1', label: 'Have run a container from Docker Hub (nginx, ubuntu, postgres)', done: false },
      { id: 'c2', label: 'Have written a Dockerfile and built a custom image', done: false },
      { id: 'c3', label: 'Have used Docker Compose for a multi-service app', done: false },
      { id: 'c4', label: 'Understand volumes vs bind mounts for data persistence', done: false },
      { id: 'c5', label: 'Can exec into a running container to debug it', done: false },
    ],
    quiz: [
      { id: 'q1', question: 'What is the difference between a Docker image and a container?', options: ['They are the same thing', 'An image is a running instance; a container is a blueprint', 'An image is a read-only blueprint; a container is a running instance', 'Containers are stored in registries; images run locally'], correctIndex: 2, explanation: 'A Docker image is a read-only template. A container is a live, running instance of that image.' },
      { id: 'q2', question: 'Which Dockerfile instruction sets the command that runs when a container starts?', options: ['RUN', 'COPY', 'CMD', 'FROM'], correctIndex: 2, explanation: 'CMD sets the default command to run when the container starts. RUN executes commands during image build. FROM specifies the base image.' },
      { id: 'q3', question: 'How do you persist data across Docker container restarts?', options: ['Use the --persist flag', 'Use volumes or bind mounts', 'Commit the container after each change', 'Data persists automatically'], correctIndex: 1, explanation: 'Docker containers are ephemeral — when they restart, their filesystem is reset. Volumes and bind mounts persist data outside the container lifecycle.' },
    ],
    documentationLinks: [
      { id: 'docker-docs', label: 'Docker Docs', url: 'https://docs.docker.com/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Play with Docker', url: 'https://labs.play-with-docker.com/', type: 'article' },
      { id: 'p2', label: 'Docker Labs — hands-on tutorials', url: 'https://docker-labs.github.io/', type: 'course' },
    ],
    miniProjects: [
      'Containerize a simple static website with a custom Dockerfile',
      'Write a multi-stage Dockerfile that builds a Node app and serves it via Nginx',
      'Build a Docker Compose stack with a web app, a database, and a reverse proxy',
      'Push a custom image to Docker Hub and pull it on another machine',
    ],
    commonMistakes: [
      'Running everything as root inside the container instead of creating a dedicated user',
      'Not using a .dockerignore, causing huge build contexts and slow builds',
      'Storing persistent data inside the container filesystem instead of a volume, then losing it on rebuild',
      'Using the latest tag in production instead of pinning specific image versions',
    ],
    nextTopics: ['docker-compose', 'kubernetes', 'virtualization-fundamentals'],
  },

  'linux-fundamentals': {
    overview: 'Linux is the dominant operating system for servers, cloud infrastructure, and embedded systems. As an IT professional, you will interact with Linux daily — whether managing servers, using cloud VMs, running containers, or working with DevOps tools.',
    concepts: [
      'Linux distributions — Ubuntu, CentOS, Debian, RHEL',
      'The filesystem hierarchy — /, /etc, /var, /home, /usr',
      'Users, groups, and file permissions (chmod, chown)',
      'The shell — bash, basic scripting',
      'Package managers — apt, yum/dnf',
      'Processes — ps, top, kill, systemd services',
      'Networking — ip, ss, netstat, firewalld/ufw',
      'SSH — secure remote access',
      'Cron jobs — scheduled tasks',
      'Log files — /var/log, journalctl',
    ],
    theory: 'Linux follows the Unix philosophy: everything is a file, programs do one thing well, and text streams connect them. The kernel manages hardware; the shell is the user interface. Permissions use a 9-bit model: owner/group/other × read/write/execute. systemd is the modern init system managing services. Package managers install software from curated repositories, handling dependencies automatically.',
    realExamples: [
      'sudo apt update && sudo apt upgrade — update all packages on Ubuntu',
      'chmod 755 script.sh — make a script executable by everyone but only writable by owner',
      'systemctl start nginx && systemctl enable nginx — start Nginx and enable it on boot',
      'tail -f /var/log/syslog — watch system logs in real time',
      'crontab -e to schedule a backup script to run every night at 2am: 0 2 * * * /opt/backup.sh',
    ],
    interviewQuestions: [
      'What do the permission numbers (e.g. 755, 644) mean in Linux?',
      'How do you find a process consuming the most CPU?',
      'What is the difference between > and >> for redirection?',
      'How do you start, stop, and enable a service with systemd?',
      'What does sudo do and how does it work?',
      'How would you find all files larger than 100MB?',
    ],
    commands: [
      'ls -la                              # List all files with details',
      'cd /var/log                         # Change directory',
      'cat /etc/os-release                 # Show distro info',
      'sudo apt update && sudo apt upgrade # Update packages (Debian/Ubuntu)',
      'sudo yum update                     # Update packages (RHEL/CentOS)',
      'chmod 755 script.sh                 # Set permissions',
      'chown user:group file               # Change ownership',
      'ps aux | grep nginx                 # Find process by name',
      'top                                 # Real-time process monitor',
      'htop                                # Better process monitor',
      'systemctl status nginx              # Check service status',
      'systemctl start|stop|restart nginx  # Control services',
      'journalctl -u nginx --since today   # View service logs',
      'df -h                               # Disk usage',
      'du -sh /var/log/*                   # Directory sizes',
      'find / -size +100M                  # Find large files',
      'grep -r "error" /var/log/           # Search log files',
      'tail -f /var/log/syslog             # Watch logs live',
      'ssh user@192.168.1.10              # SSH into server',
      'scp file.txt user@server:/tmp/      # Copy file to server',
    ],
    checklist: [
      { id: 'c1', label: 'Can navigate the filesystem and explain the hierarchy', done: false },
      { id: 'c2', label: 'Can manage files, permissions, and ownership from the CLI', done: false },
      { id: 'c3', label: 'Can install, start, enable, and troubleshoot services', done: false },
      { id: 'c4', label: 'Have written a basic bash script', done: false },
      { id: 'c5', label: 'Can SSH into a remote server from the command line', done: false },
      { id: 'c6', label: 'Know how to read log files with tail/journalctl', done: false },
    ],
    quiz: [
      { id: 'q1', question: 'What does chmod 755 set on a file?', options: ['Read-only for everyone', 'Owner: rwx, Group: r-x, Others: r-x', 'Full access for everyone', 'Owner: rw-, Group: r--, Others: r--'], correctIndex: 1, explanation: 'chmod 755 = owner (7=rwx), group (5=r-x), others (5=r-x). The owner can read/write/execute; group and others can only read and execute.' },
      { id: 'q2', question: 'Which command shows real-time CPU and memory usage for all processes?', options: ['ps aux', 'top', 'ls -la', 'df -h'], correctIndex: 1, explanation: 'top (and the improved htop) shows a live, updating view of all processes with CPU%, memory%, and other stats.' },
      { id: 'q3', question: 'What command enables a systemd service to start automatically on boot?', options: ['systemctl start nginx', 'systemctl enable nginx', 'service nginx boot', 'chkconfig nginx on'], correctIndex: 1, explanation: 'systemctl enable creates a symlink so the service starts at boot. systemctl start starts it immediately (but not on next boot unless enabled).' },
    ],
    documentationLinks: [
      { id: 'linux-journey', label: 'Linux Journey', url: 'https://linuxjourney.com/', type: 'course' },
      { id: 'archwiki', label: 'Arch Wiki (general Linux reference)', url: 'https://wiki.archlinux.org/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'OverTheWire — Bandit wargame', url: 'https://overthewire.org/wargames/bandit/', type: 'article' },
      { id: 'p2', label: 'Katacoda-style Linux scenarios — Killercoda', url: 'https://killercoda.com/', type: 'article' },
    ],
    miniProjects: [
      'Set up a home Linux server and configure SSH key-based login',
      'Write a bash backup script that archives a directory and rotates old backups via cron',
      'Deploy and secure an Nginx web server with a firewall (ufw or firewalld)',
      'Build a log-monitoring script that alerts when an error pattern appears in /var/log',
    ],
    commonMistakes: [
      'Running commands as root by default instead of using sudo only when necessary',
      'Editing config files without a backup, then having no way to revert a bad change',
      'Using chmod 777 to "fix" a permissions error instead of understanding the actual owner/group issue',
      'Not checking journalctl/logs first when a service fails to start',
    ],
    nextTopics: ['bash', 'ssh', 'windows-server'],
  },

  subnetting: {
    overview: 'Subnetting is the practice of dividing a single network into smaller sub-networks (subnets). It is one of the most heavily tested topics in networking certifications and a daily tool for network administrators and cloud engineers.',
    concepts: [
      'IPv4 address structure — four octets (32 bits)',
      'Network vs host portion of an address',
      'Subnet mask — binary representation',
      'CIDR notation (e.g. /24, /26)',
      'Calculating network address, broadcast, and valid hosts',
      'VLSM — Variable Length Subnet Masking',
      'Private IP ranges — 10.x, 172.16-31.x, 192.168.x',
    ],
    theory: 'An IPv4 address is 32 bits split into 4 octets. The subnet mask determines which bits belong to the network and which to hosts. /24 means 24 bits are the network — leaving 8 bits for 254 usable hosts (256 minus network and broadcast). /26 gives 4 subnets from a /24, each with 62 hosts. The formula: 2^n subnets (n = borrowed bits), 2^h - 2 hosts (h = host bits).',
    interviewQuestions: [
      'How many usable hosts are in a /26 subnet?',
      'What is the broadcast address of 192.168.1.0/26?',
      'What is the difference between a /24 and a /25 subnet?',
      'What are the three private IPv4 address ranges?',
      'Why do we subnet networks in the first place?',
    ],
    commands: [
      '# Quick subnet reference',
      '/24 = 255.255.255.0   = 254 hosts',
      '/25 = 255.255.255.128 = 126 hosts',
      '/26 = 255.255.255.192 = 62 hosts',
      '/27 = 255.255.255.224 = 30 hosts',
      '/28 = 255.255.255.240 = 14 hosts',
      '/29 = 255.255.255.248 = 6 hosts',
      '/30 = 255.255.255.252 = 2 hosts',
      '',
      'ipcalc 192.168.1.0/26               # Linux subnet calculator',
      'Get-NetIPAddress                     # PowerShell: show IP config',
    ],
    checklist: [
      { id: 'c1', label: 'Can calculate hosts per subnet for /24 through /30 without a calculator', done: false },
      { id: 'c2', label: 'Can identify the network, broadcast, and valid host range for any /24–/30', done: false },
      { id: 'c3', label: 'Have completed 20+ subnet practice problems', done: false },
      { id: 'c4', label: 'Know all three private IP address ranges', done: false },
    ],
    quiz: [
      { id: 'q1', question: 'How many usable host addresses are in a /26 subnet?', options: ['64', '62', '30', '254'], correctIndex: 1, explanation: '/26 has 6 host bits → 2^6 = 64 addresses. Subtract 2 (network + broadcast) = 62 usable hosts.' },
      { id: 'q2', question: 'Which of these is a valid private IP address range?', options: ['172.32.0.0/12', '192.169.0.0/16', '10.0.0.0/8', '11.0.0.0/8'], correctIndex: 2, explanation: 'The three private ranges are: 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16. 172.32.x.x and 192.169.x.x are public.' },
    ],
    documentationLinks: [
      { id: 'rfc1918', label: 'RFC 1918 — Private Address Space', url: 'https://www.rfc-editor.org/rfc/rfc1918', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Cisco Skills For All — Subnetting practice', url: 'https://skillsforall.com', type: 'course' },
      { id: 'p2', label: 'subnetting.net — practice generator', url: 'https://subnetting.net/', type: 'article' },
    ],
    miniProjects: [
      'Design a VLSM addressing scheme for a company with 4 departments of different sizes from a single /24',
      'Build a spreadsheet subnet calculator without using any online tool',
      'Configure static IPs and default gateways on 3 VMs across two subnets and verify routing',
    ],
    commonMistakes: [
      'Forgetting to subtract network and broadcast addresses when counting usable hosts',
      'Mixing up subnet mask and wildcard mask (used in ACLs) — they are inverses of each other',
      'Choosing a subnet size that leaves no room for growth, forcing a re-addressing project later',
      'Miscalculating the broadcast address by not aligning to the correct block size',
    ],
    nextTopics: ['ipv4', 'routing', 'nat'],
  },

  // ------------------------------------------------------------- Hardware
  'hardware-fundamentals': {
    overview: 'Hardware fundamentals cover the physical components that make up a computer — CPU, RAM, storage, motherboard, power supply, and peripherals — and how they work together. Every IT Support technician needs this knowledge to diagnose failures, build or upgrade machines, and speak intelligently with vendors.',
    checklist: [
      { id: 'c1', label: 'Can identify and name every major component inside a desktop PC', done: false },
      { id: 'c2', label: 'Understand the boot process from power-on to OS load (POST, BIOS/UEFI)', done: false },
      { id: 'c3', label: 'Can diagnose common hardware failures (no POST, overheating, failed drive)', done: false },
      { id: 'c4', label: 'Have physically installed or replaced RAM, a drive, or a GPU', done: false },
      { id: 'c5', label: 'Know the difference between HDD, SSD, and NVMe storage', done: false },
    ],
    documentationLinks: [
      { id: 'crucial-guide', label: 'CompTIA A+ Core 1 exam objectives (hardware)', url: 'https://www.comptia.org/certifications/a', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'PCPartPicker — build and compatibility practice', url: 'https://pcpartpicker.com/', type: 'tool' },
    ],
    miniProjects: [
      'Build a PC from spare or budget parts and document every component choice',
      'Diagnose and fix a "no POST" scenario on a test machine by isolating components',
      'Upgrade a laptop from HDD to SSD and clone the existing OS drive',
    ],
    interviewQuestions: [
      'Walk me through what happens between pressing the power button and seeing the OS login screen.',
      'What is the difference between RAM and storage?',
      'How would you troubleshoot a computer that powers on but shows no display?',
      'What is the difference between SATA SSD and NVMe SSD?',
      'How do you determine if a hardware issue is the motherboard, RAM, or PSU?',
    ],
    commonMistakes: [
      'Not discharging static electricity before touching internal components, risking ESD damage',
      'Assuming a "no boot" issue is always the hard drive when it could be RAM, PSU, or a loose cable',
      'Mixing up RAM speed/generation compatibility when upgrading',
      'Ignoring thermal paste and cooling when diagnosing random shutdowns',
    ],
    nextTopics: ['windows-10-11', 'troubleshooting'],
  },

  // ----------------------------------------------------- Operating Systems
  'windows-10-11': {
    overview: 'Windows 10/11 installation and configuration is a day-one skill for IT Support: imaging machines, managing updates, configuring user accounts, and troubleshooting the OS. Most corporate end-user devices run Windows, making this one of the highest-frequency skills in helpdesk and desktop support roles.',
    checklist: [
      { id: 'c1', label: 'Can perform a clean install of Windows from USB media', done: false },
      { id: 'c2', label: 'Know how to join a machine to a domain or Azure AD', done: false },
      { id: 'c3', label: 'Can manage Windows Update, drivers, and local user accounts', done: false },
      { id: 'c4', label: 'Comfortable using Event Viewer, Task Manager, and Services.msc for troubleshooting', done: false },
      { id: 'c5', label: 'Can use PowerShell for basic system administration tasks', done: false },
    ],
    documentationLinks: [
      { id: 'ms-win-docs', label: 'Microsoft Learn — Windows Client documentation', url: 'https://learn.microsoft.com/en-us/windows/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Microsoft Learn — Windows administration modules', url: 'https://learn.microsoft.com/en-us/training/browse/?products=windows', type: 'course' },
    ],
    miniProjects: [
      'Build a Windows 11 unattended install USB with an answer file',
      'Configure a fresh Windows install with domain join, BitLocker, and standard user policies',
      'Write a PowerShell script that audits installed software and exports it to CSV',
    ],
    interviewQuestions: [
      'How would you troubleshoot a Windows machine stuck on the boot screen?',
      'What is the difference between a local account and a Microsoft/Azure AD account?',
      'How do you check what is causing high CPU/disk usage on a Windows machine?',
      'What is the Windows registry and when would you edit it directly?',
      'How would you roll back a problematic Windows Update?',
    ],
    commonMistakes: [
      'Editing the registry without exporting a backup first',
      'Disabling Windows Update entirely instead of managing it (deferral, maintenance windows)',
      'Not checking Event Viewer before assuming a hardware cause for a crash',
      'Running long-term on an unactivated or unlicensed Windows install in a professional environment',
    ],
    nextTopics: ['active-directory', 'powershell', 'troubleshooting'],
  },

  'macos-fundamentals': {
    overview: 'macOS fundamentals cover Apple\'s desktop operating system — its Unix-based foundation, System Settings, user/account management, and the tools IT Support uses to manage Mac fleets in mixed-OS environments. Increasingly common in startups and creative industries, macOS support is a valuable complementary skill to Windows administration.',
    checklist: [
      { id: 'c1', label: 'Comfortable navigating Finder, System Settings, and Spotlight', done: false },
      { id: 'c2', label: 'Understand macOS user accounts, FileVault, and Gatekeeper', done: false },
      { id: 'c3', label: 'Know basic Terminal commands and that macOS is Unix-based', done: false },
      { id: 'c4', label: 'Can enroll a Mac into an MDM (Jamf, Kandji, Intune)', done: false },
      { id: 'c5', label: 'Can troubleshoot a Mac that won\'t boot using Recovery Mode', done: false },
    ],
    documentationLinks: [
      { id: 'apple-support-it', label: 'Apple Platform Deployment Guide', url: 'https://support.apple.com/guide/deployment/welcome/web', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Apple Developer Documentation', url: 'https://developer.apple.com/documentation/', type: 'documentation' },
    ],
    miniProjects: [
      'Set up FileVault disk encryption and document the recovery key process',
      'Write a shell script that reports disk space, battery health, and installed apps on a Mac',
      'Enroll a test Mac in a free-tier MDM trial and push a configuration profile',
    ],
    interviewQuestions: [
      'What is the Unix relationship between macOS and Linux?',
      'How would you troubleshoot a Mac that won\'t boot past the Apple logo?',
      'What is FileVault and why would an organization require it?',
      'How does Gatekeeper protect users from unsigned applications?',
      'What tools would you use to manage a fleet of Macs remotely?',
    ],
    commonMistakes: [
      'Assuming all Windows troubleshooting habits transfer directly — macOS uses different tools (e.g. Console instead of Event Viewer)',
      'Forgetting to record the FileVault recovery key, locking out a user permanently',
      'Not accounting for Apple Silicon vs Intel differences when installing software',
      'Ignoring macOS update cadence and letting machines fall multiple major versions behind',
    ],
    nextTopics: ['windows-10-11', 'linux-fundamentals'],
  },

  // --------------------------------------------------------- Networking (remaining)
  'networking-basics': {
    overview: 'Networking Basics introduces the core vocabulary and mental model for how devices communicate: IP addresses, MAC addresses, switches, routers, and the client-server model. It is the entry point for every other networking topic and a prerequisite for nearly all IT Support and Sysadmin roles.',
    checklist: [
      { id: 'c1', label: 'Can explain the difference between a switch, router, and modem', done: false },
      { id: 'c2', label: 'Understand IP addresses, MAC addresses, and default gateways', done: false },
      { id: 'c3', label: 'Can set up a small home/office network from scratch', done: false },
      { id: 'c4', label: 'Know the client-server communication model', done: false },
      { id: 'c5', label: 'Can use ipconfig/ifconfig to inspect a machine\'s network config', done: false },
    ],
    documentationLinks: [
      { id: 'cisco-netacad', label: 'Cisco Networking Academy — Networking Essentials', url: 'https://www.netacad.com/', type: 'course' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Cisco Skills For All', url: 'https://skillsforall.com', type: 'course' },
      { id: 'p2', label: 'Packet Tracer network simulations', url: 'https://www.netacad.com/courses/packet-tracer', type: 'tool' },
    ],
    miniProjects: [
      'Diagram your home network including every device, IP, and connection type',
      'Set up a small LAN with a router, switch, and 3+ devices, then document IP assignments',
      'Use Packet Tracer to simulate a two-router topology with static routing',
    ],
    interviewQuestions: [
      'What is the difference between a switch and a router?',
      'What is a default gateway and why is it needed?',
      'Explain the client-server model with a real example.',
      'What is the difference between a public and a private IP address?',
      'How would you troubleshoot "no internet access" on a single workstation?',
    ],
    commonMistakes: [
      'Confusing IP addresses (logical, Layer 3) with MAC addresses (physical, Layer 2)',
      'Assuming a device with a valid IP automatically has internet access — gateway/DNS may still be misconfigured',
      'Not checking physical layer issues (cables, link lights) before troubleshooting software',
      'Using consumer terms loosely — e.g. calling any networking device a "router" regardless of its actual role',
    ],
    nextTopics: ['osi-model', 'tcp-ip', 'ipv4'],
  },

  'osi-model': {
    overview: 'The OSI Model is a 7-layer conceptual framework describing how network communication happens, from physical cables to application data. It gives IT professionals a shared vocabulary for isolating problems ("is this a Layer 2 or Layer 3 issue?") and is one of the most frequently tested concepts in networking interviews and certifications.',
    checklist: [
      { id: 'c1', label: 'Can recite all 7 layers in order (both directions)', done: false },
      { id: 'c2', label: 'Can map real protocols/devices to their correct layer', done: false },
      { id: 'c3', label: 'Understand encapsulation and de-encapsulation across layers', done: false },
      { id: 'c4', label: 'Can use the OSI model to structure troubleshooting steps', done: false },
      { id: 'c5', label: 'Know the difference between the OSI model and the TCP/IP model', done: false },
    ],
    documentationLinks: [
      { id: 'cisco-osi', label: 'Cisco — OSI Reference Model overview', url: 'https://www.cisco.com/', type: 'article' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Cisco Skills For All — OSI Model module', url: 'https://skillsforall.com', type: 'course' },
    ],
    miniProjects: [
      'Create a reference chart mapping common protocols (HTTP, TCP, IP, Ethernet) to their OSI layer',
      'Use Wireshark to capture traffic and label each visible layer of a single packet',
      'Practice a "layer-by-layer" troubleshooting walkthrough for a fictional "site is down" ticket',
    ],
    interviewQuestions: [
      'List the 7 layers of the OSI model from top to bottom.',
      'At which layer does a switch operate? A router?',
      'What is encapsulation in the context of the OSI model?',
      'How does the OSI model differ from the 4-layer TCP/IP model?',
      'If a user can ping a server but not open a webpage on it, which layers would you investigate?',
    ],
    commonMistakes: [
      'Memorizing the layer names without understanding what actually happens at each one',
      'Assuming the OSI model reflects exactly how real-world protocols are implemented (TCP/IP is the practical model actually used)',
      'Mixing up Layer 2 (switching/MAC) and Layer 3 (routing/IP) troubleshooting steps',
      'Forgetting that Layer 1 (physical) problems — a bad cable — masquerade as "software" issues',
    ],
    nextTopics: ['tcp-ip', 'switching', 'routing'],
  },

  ipv4: {
    overview: 'IPv4 addressing is the 32-bit addressing scheme that has run the internet since the 1980s. Even with IPv6 adoption growing, IPv4 remains dominant in enterprise networks, making it essential knowledge for subnetting, routing, firewall rules, and troubleshooting connectivity.',
    checklist: [
      { id: 'c1', label: 'Can convert an IPv4 address between decimal and binary', done: false },
      { id: 'c2', label: 'Understand address classes and why classless (CIDR) addressing replaced them', done: false },
      { id: 'c3', label: 'Can identify public vs private vs reserved IPv4 ranges', done: false },
      { id: 'c4', label: 'Know how static vs dynamic (DHCP) IP assignment works', done: false },
      { id: 'c5', label: 'Can read and interpret a CIDR notation address (e.g. 192.168.1.0/24)', done: false },
    ],
    documentationLinks: [
      { id: 'rfc791-2', label: 'RFC 791 — Internet Protocol', url: 'https://www.rfc-editor.org/rfc/rfc791', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Cisco Skills For All — IPv4 Addressing', url: 'https://skillsforall.com', type: 'course' },
    ],
    miniProjects: [
      'Convert 20 random IPv4 addresses to binary by hand, then verify with a calculator',
      'Configure static IPv4 addresses on multiple VMs and verify connectivity between them',
      'Build a spreadsheet mapping CIDR notation to subnet mask and usable host count',
    ],
    interviewQuestions: [
      'How many bits make up an IPv4 address?',
      'What is the difference between a public and a private IPv4 address?',
      'What is CIDR notation and why did it replace classful addressing?',
      'How does a device know whether to send traffic locally or to the gateway?',
      'What is 169.254.x.x and when would you see it (APIPA)?',
    ],
    commonMistakes: [
      'Confusing the network address and broadcast address with usable host addresses',
      'Not recognizing an APIPA (169.254.x.x) address as a sign that DHCP failed',
      'Assuming any private IP can reach the internet directly without NAT',
      'Miscounting host bits vs network bits when reading CIDR notation',
    ],
    nextTopics: ['subnetting', 'ipv6', 'dhcp'],
  },

  ipv6: {
    overview: 'IPv6 is the successor to IPv4, using 128-bit addresses to solve IPv4 address exhaustion. Cloud providers, mobile carriers, and modern enterprise networks increasingly run dual-stack (IPv4 + IPv6), making IPv6 fluency a differentiator for networking and cloud roles.',
    checklist: [
      { id: 'c1', label: 'Can read and abbreviate an IPv6 address correctly (:: notation)', done: false },
      { id: 'c2', label: 'Understand the difference between global unicast, link-local, and unique local addresses', done: false },
      { id: 'c3', label: 'Know how IPv6 address autoconfiguration (SLAAC) works', done: false },
      { id: 'c4', label: 'Understand why IPv6 has no NAT requirement (theoretically)', done: false },
      { id: 'c5', label: 'Can enable and test IPv6 connectivity on a home/lab network', done: false },
    ],
    documentationLinks: [
      { id: 'rfc8200', label: 'RFC 8200 — Internet Protocol, Version 6', url: 'https://www.rfc-editor.org/rfc/rfc8200', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Hurricane Electric IPv6 Certification', url: 'https://ipv6.he.net/certification/', type: 'course' },
    ],
    miniProjects: [
      'Enable IPv6 on a home router and verify connectivity with ping6/traceroute6',
      'Practice abbreviating and expanding 15 full IPv6 addresses',
      'Configure a dual-stack VM and compare routing behavior for IPv4 vs IPv6 traffic',
    ],
    interviewQuestions: [
      'How many bits does an IPv6 address use, and how is that different from IPv4?',
      'What does :: mean in an IPv6 address?',
      'What is SLAAC and how does it differ from DHCP?',
      'Why was NAT considered unnecessary in the original IPv6 design?',
      'What is a link-local address and what prefix does it use (fe80::/10)?',
    ],
    commonMistakes: [
      'Assuming an environment has "no IPv6" when it is actually silently dual-stacked and could be a security gap',
      'Writing an IPv6 address with two :: shorthand groups, which is invalid',
      'Forgetting that firewall rules written for IPv4 do not automatically apply to IPv6 traffic',
      'Treating IPv6 subnetting like IPv4 — IPv6 subnetting almost always uses /64 for a LAN segment',
    ],
    nextTopics: ['ipv4', 'subnetting', 'routing'],
  },

  dhcp: {
    overview: 'DHCP (Dynamic Host Configuration Protocol) automatically assigns IP addresses, subnet masks, gateways, and DNS servers to devices on a network. Without it, every device would need manual IP configuration — DHCP is what makes plug-and-play networking possible and is a daily concern for network and sysadmin roles.',
    checklist: [
      { id: 'c1', label: 'Can explain the DORA process (Discover, Offer, Request, Acknowledge)', done: false },
      { id: 'c2', label: 'Have configured a DHCP scope with a start/end range and exclusions', done: false },
      { id: 'c3', label: 'Understand DHCP reservations vs dynamic leases', done: false },
      { id: 'c4', label: 'Know how DHCP relay/IP helper works across subnets', done: false },
      { id: 'c5', label: 'Can troubleshoot a client stuck with an APIPA address', done: false },
    ],
    documentationLinks: [
      { id: 'rfc2131', label: 'RFC 2131 — Dynamic Host Configuration Protocol', url: 'https://www.rfc-editor.org/rfc/rfc2131', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Cisco Skills For All — DHCP module', url: 'https://skillsforall.com', type: 'course' },
    ],
    miniProjects: [
      'Configure a DHCP server (Windows Server or dnsmasq on Linux) with a defined scope and reservations',
      'Simulate a rogue DHCP server scenario in a lab and identify the symptoms',
      'Write a script that parses DHCP lease logs and reports active leases',
    ],
    interviewQuestions: [
      'Walk me through the DORA process step by step.',
      'What is the difference between a DHCP reservation and a static IP?',
      'What problem does DHCP relay solve?',
      'How would you troubleshoot a client that receives a 169.254.x.x address?',
      'What is DHCP lease time and why does it matter?',
    ],
    commonMistakes: [
      'Overlapping DHCP scopes between two servers, causing duplicate IP assignment',
      'Setting lease times too short in large environments, causing unnecessary broadcast traffic',
      'Forgetting to configure DHCP relay on routers for multi-subnet environments',
      'Not excluding statically-assigned IPs from the DHCP scope, causing address conflicts',
    ],
    nextTopics: ['dns', 'subnetting', 'nat'],
  },

  vpn: {
    overview: 'A VPN (Virtual Private Network) creates an encrypted tunnel over an untrusted network like the internet, allowing remote users to securely access internal resources as if they were on the local network. VPNs are essential for remote work, site-to-site connectivity, and are a common topic in security and networking interviews.',
    checklist: [
      { id: 'c1', label: 'Understand the difference between site-to-site and remote-access VPNs', done: false },
      { id: 'c2', label: 'Know the difference between IPsec and SSL/TLS VPNs', done: false },
      { id: 'c3', label: 'Can configure a client VPN connection (OpenVPN or WireGuard)', done: false },
      { id: 'c4', label: 'Understand split-tunnel vs full-tunnel VPN configurations', done: false },
      { id: 'c5', label: 'Can troubleshoot a VPN connection that establishes but has no resource access', done: false },
    ],
    documentationLinks: [
      { id: 'wireguard-docs', label: 'WireGuard — official documentation', url: 'https://www.wireguard.com/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'DigitalOcean — WireGuard/OpenVPN tutorials', url: 'https://www.digitalocean.com/community/tutorials', type: 'article' },
    ],
    miniProjects: [
      'Set up a self-hosted WireGuard VPN server on a cloud VM and connect from a laptop',
      'Configure a site-to-site VPN between two virtual routers in a lab environment',
      'Compare latency and throughput between OpenVPN and WireGuard on the same connection',
    ],
    interviewQuestions: [
      'What is the difference between site-to-site and remote-access VPN?',
      'How does a VPN provide confidentiality and integrity for traffic?',
      'What is split tunneling and what are its security tradeoffs?',
      'What ports/protocols does IPsec typically use?',
      'How would you troubleshoot a VPN client that connects but can\'t reach internal resources?',
    ],
    commonMistakes: [
      'Enabling split tunneling without understanding it routes some traffic outside the encrypted tunnel',
      'Not accounting for MTU/fragmentation issues that cause "connects but slow/broken" VPN symptoms',
      'Using weak or outdated encryption ciphers for compatibility instead of enforcing modern standards',
      'Forgetting to update routing tables or firewall rules after establishing a site-to-site tunnel',
    ],
    nextTopics: ['firewalls', 'nat', 'security-fundamentals'],
  },

  nat: {
    overview: 'NAT (Network Address Translation) allows multiple devices on a private network to share a single public IP address, translating private addresses to public ones (and back) as traffic crosses the boundary. NAT is what makes IPv4 address scarcity manageable and is foundational to how home and corporate networks reach the internet.',
    checklist: [
      { id: 'c1', label: 'Can explain why NAT exists and the IPv4 exhaustion problem it solves', done: false },
      { id: 'c2', label: 'Understand the difference between static NAT, dynamic NAT, and PAT (NAT overload)', done: false },
      { id: 'c3', label: 'Know how port forwarding relates to NAT', done: false },
      { id: 'c4', label: 'Can read a NAT translation table and explain each entry', done: false },
      { id: 'c5', label: 'Understand why NAT complicates certain peer-to-peer and VoIP protocols', done: false },
    ],
    documentationLinks: [
      { id: 'rfc3022', label: 'RFC 3022 — Traditional IP Network Address Translator', url: 'https://www.rfc-editor.org/rfc/rfc3022', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Cisco Skills For All — NAT module', url: 'https://skillsforall.com', type: 'course' },
    ],
    miniProjects: [
      'Configure port forwarding on a home router to expose a local web server externally',
      'Set up PAT on a lab router (or pfSense) and capture the translation table',
      'Diagram how a packet\'s source IP/port changes as it traverses a NAT boundary',
    ],
    interviewQuestions: [
      'What problem does NAT solve?',
      'What is the difference between NAT and PAT (NAT overload)?',
      'How does port forwarding work in relation to NAT?',
      'Why can NAT cause issues with protocols like FTP or some VoIP setups?',
      'How would a device behind NAT initiate an outbound connection successfully?',
    ],
    commonMistakes: [
      'Confusing NAT with a firewall — NAT is an address-translation mechanism, not primarily a security control',
      'Forgetting that inbound connections require explicit port forwarding through NAT',
      'Not accounting for NAT when troubleshooting why an external service can\'t "see" a client\'s real IP',
      'Assuming IPv6 needs NAT the same way IPv4 does',
    ],
    nextTopics: ['firewalls', 'ipv4', 'vpn'],
  },

  firewalls: {
    overview: 'Firewalls inspect and control network traffic based on rules, acting as the primary gatekeeper between trusted and untrusted networks. Understanding firewall types, rule ordering, and common configurations is essential for anyone in networking, security, or system administration.',
    checklist: [
      { id: 'c1', label: 'Understand the difference between stateful and stateless firewalls', done: false },
      { id: 'c2', label: 'Can write and order firewall rules (allow/deny, most-specific-first)', done: false },
      { id: 'c3', label: 'Know the difference between host-based and network firewalls', done: false },
      { id: 'c4', label: 'Have configured ufw/firewalld or Windows Defender Firewall rules', done: false },
      { id: 'c5', label: 'Understand what a next-generation firewall (NGFW) adds over a traditional one', done: false },
    ],
    documentationLinks: [
      { id: 'ufw-docs', label: 'Ubuntu UFW documentation', url: 'https://help.ubuntu.com/community/UFW', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'TryHackMe — Firewall fundamentals room', url: 'https://tryhackme.com/', type: 'article' },
    ],
    miniProjects: [
      'Configure ufw or firewalld to allow only SSH, HTTP, and HTTPS on a lab server',
      'Set up a "deny by default" ruleset and test it against several connection attempts',
      'Build a network diagram showing a DMZ with correct firewall zoning',
    ],
    interviewQuestions: [
      'What is the difference between a stateful and a stateless firewall?',
      'What is a DMZ and why is it used?',
      'How does rule order affect a firewall\'s behavior?',
      'What is the difference between a host-based firewall and a network firewall?',
      'How would you troubleshoot a service that is up but unreachable due to a firewall?',
    ],
    commonMistakes: [
      'Writing overly broad "allow all" rules to fix a connectivity issue instead of diagnosing the actual port/protocol needed',
      'Forgetting rule order matters — a broad deny rule placed before a specific allow rule blocks it',
      'Leaving default-allow outbound rules on production servers, increasing exfiltration risk',
      'Not logging denied traffic, making later troubleshooting and auditing difficult',
    ],
    nextTopics: ['security-fundamentals', 'vpn', 'nat'],
  },

  routing: {
    overview: 'Routing is the process of forwarding packets between different networks based on their destination IP address. Every multi-network environment — from a small office to the entire internet — relies on routing protocols and routing tables, making this a core skill for network engineers and system administrators.',
    checklist: [
      { id: 'c1', label: 'Can read and interpret a routing table', done: false },
      { id: 'c2', label: 'Understand static vs dynamic routing', done: false },
      { id: 'c3', label: 'Know the basic difference between distance-vector and link-state protocols', done: false },
      { id: 'c4', label: 'Have configured static routes on a router or Linux box', done: false },
      { id: 'c5', label: 'Understand what a default route (0.0.0.0/0) does', done: false },
    ],
    documentationLinks: [
      { id: 'cisco-routing', label: 'Cisco — IP Routing configuration guides', url: 'https://www.cisco.com/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Packet Tracer routing labs (Cisco NetAcad)', url: 'https://www.netacad.com/courses/packet-tracer', type: 'tool' },
    ],
    miniProjects: [
      'Configure static routing between three simulated routers/networks in Packet Tracer or GNS3',
      'Set up a Linux box as a router using ip route and enable IP forwarding',
      'Diagram the path a packet takes through multiple hops using traceroute output',
    ],
    interviewQuestions: [
      'What is the difference between static and dynamic routing?',
      'What does a default route do?',
      'What is the difference between distance-vector and link-state routing protocols?',
      'How does a router decide which route to use when multiple match?',
      'How would you troubleshoot a routing loop?',
    ],
    commonMistakes: [
      'Forgetting to enable IP forwarding on a Linux box configured as a router',
      'Creating routes that conflict, causing a routing loop',
      'Not understanding administrative distance when multiple routing sources conflict',
      'Assuming a missing default route only affects internet access, not realizing it can break intra-network routing too',
    ],
    nextTopics: ['switching', 'osi-model', 'subnetting'],
  },

  switching: {
    overview: 'Switching operates at Layer 2, using MAC addresses to forward frames within a local network. Understanding switches, VLANs, and spanning tree is essential for anyone managing office or data center networks, and it is a frequent topic in networking certification exams.',
    checklist: [
      { id: 'c1', label: 'Understand how a switch learns and forwards based on MAC addresses', done: false },
      { id: 'c2', label: 'Know what VLANs are and why they are used for segmentation', done: false },
      { id: 'c3', label: 'Understand trunk ports vs access ports', done: false },
      { id: 'c4', label: 'Know what Spanning Tree Protocol (STP) prevents', done: false },
      { id: 'c5', label: 'Have configured a VLAN on a managed switch or in Packet Tracer', done: false },
    ],
    documentationLinks: [
      { id: 'cisco-switching', label: 'Cisco — Switching and VLAN configuration guides', url: 'https://www.cisco.com/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Cisco Packet Tracer VLAN labs', url: 'https://www.netacad.com/courses/packet-tracer', type: 'tool' },
    ],
    miniProjects: [
      'Configure 3 VLANs on a simulated switch and verify inter-VLAN isolation',
      'Set up a trunk link between two switches carrying multiple VLANs',
      'Simulate a switching loop and observe STP block a redundant path',
    ],
    interviewQuestions: [
      'How does a switch learn which MAC addresses are on which ports?',
      'What is a VLAN and why would you use one?',
      'What is the difference between an access port and a trunk port?',
      'What problem does Spanning Tree Protocol solve?',
      'What happens when a switch receives a frame for a MAC address not in its table?',
    ],
    commonMistakes: [
      'Forgetting to tag VLANs correctly on trunk ports, causing traffic to drop between switches',
      'Creating physical loops without STP enabled, causing a broadcast storm',
      'Assuming a switch can route between VLANs without a Layer 3 device (router or L3 switch)',
      'Not documenting VLAN assignments, leading to configuration drift over time',
    ],
    nextTopics: ['routing', 'osi-model', 'networking-basics'],
  },

  ssh: {
    overview: 'SSH (Secure Shell) provides encrypted remote access to servers and network devices, replacing insecure protocols like Telnet. It is the primary way Linux systems, cloud servers, and network appliances are administered remotely, making it one of the most-used tools in an IT professional\'s daily workflow.',
    checklist: [
      { id: 'c1', label: 'Can connect to a remote host via SSH from the command line', done: false },
      { id: 'c2', label: 'Have generated and configured SSH key pairs for passwordless login', done: false },
      { id: 'c3', label: 'Understand SSH config files (~/.ssh/config) for managing multiple hosts', done: false },
      { id: 'c4', label: 'Can use scp/sftp to transfer files securely', done: false },
      { id: 'c5', label: 'Know how to harden SSH (disable root login, disable password auth)', done: false },
    ],
    documentationLinks: [
      { id: 'openssh-docs', label: 'OpenSSH manual pages', url: 'https://www.openssh.com/manual.html', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'OverTheWire — Bandit (SSH-based wargame)', url: 'https://overthewire.org/wargames/bandit/', type: 'article' },
    ],
    miniProjects: [
      'Generate an SSH key pair, disable password authentication, and connect using the key only',
      'Set up an SSH config file to manage aliases for 3+ remote hosts',
      'Configure an SSH tunnel to securely access a service running on a remote private port',
    ],
    interviewQuestions: [
      'How does SSH key-based authentication work compared to password authentication?',
      'What port does SSH use by default, and would you ever change it?',
      'What is an SSH tunnel and when would you use one?',
      'How would you harden an SSH server against brute-force attacks?',
      'What is the difference between scp and sftp?',
    ],
    commonMistakes: [
      'Leaving password authentication enabled alongside key-based auth, weakening the security benefit',
      'Storing the private key without a passphrase on a shared or portable machine',
      'Not restricting SSH access by IP or using fail2ban, leaving the server open to brute-force attempts',
      'Forgetting file permissions on ~/.ssh must be restrictive (700 for the dir, 600 for keys) or SSH will refuse them',
    ],
    nextTopics: ['linux-fundamentals', 'security-fundamentals', 'bash'],
  },

  // ---------------------------------------------------------- Scripting
  powershell: {
    overview: 'PowerShell is Microsoft\'s object-oriented command-line shell and scripting language, used to automate virtually every aspect of Windows and Microsoft 365 administration. For anyone working in Windows-heavy environments, PowerShell proficiency is what separates manual, repetitive admin work from scalable automation.',
    checklist: [
      { id: 'c1', label: 'Comfortable with PowerShell syntax, cmdlets, and the pipeline', done: false },
      { id: 'c2', label: 'Can write scripts using variables, loops, and conditionals', done: false },
      { id: 'c3', label: 'Know how to use Get-Help and Get-Command to discover cmdlets', done: false },
      { id: 'c4', label: 'Have automated a real admin task (bulk AD changes, reporting, etc.)', done: false },
      { id: 'c5', label: 'Understand PowerShell remoting (Invoke-Command, Enter-PSSession)', done: false },
    ],
    documentationLinks: [
      { id: 'ms-ps-docs', label: 'Microsoft Learn — PowerShell documentation', url: 'https://learn.microsoft.com/en-us/powershell/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Microsoft Learn — PowerShell learning paths', url: 'https://learn.microsoft.com/en-us/training/', type: 'course' },
      { id: 'p2', label: 'Exercism — PowerShell track', url: 'https://exercism.org/tracks/powershell', type: 'article' },
    ],
    miniProjects: [
      'Write a script that reports disk space, uptime, and installed hotfixes on remote machines',
      'Automate bulk Active Directory user creation from a CSV file',
      'Build a script that monitors a folder and archives files older than 30 days',
      'Create a scheduled PowerShell script that emails a daily system health report',
    ],
    interviewQuestions: [
      'What makes PowerShell different from traditional shells like cmd or bash (object pipeline)?',
      'How would you find all cmdlets related to a topic you don\'t know the exact name for?',
      'What is the difference between Invoke-Command and Enter-PSSession?',
      'How do you handle errors in a PowerShell script (try/catch)?',
      'What is the execution policy and why does it matter?',
    ],
    commonMistakes: [
      'Treating PowerShell output as plain text instead of leveraging its object pipeline (using Select-String instead of Where-Object)',
      'Setting ExecutionPolicy to Unrestricted globally instead of scoping it appropriately',
      'Not using -WhatIf before running destructive bulk operations',
      'Hardcoding credentials in scripts instead of using secure credential storage',
    ],
    nextTopics: ['active-directory', 'automation', 'windows-server'],
  },

  bash: {
    overview: 'Bash is the default shell and scripting language on most Linux distributions and macOS, used to automate system administration tasks, chain commands, and glue tools together. It is a foundational skill for anyone working with Linux servers, cloud infrastructure, or DevOps pipelines.',
    checklist: [
      { id: 'c1', label: 'Comfortable with shell scripting basics: variables, loops, conditionals, functions', done: false },
      { id: 'c2', label: 'Understand pipes, redirection, and command chaining (|, >, >>, &&)', done: false },
      { id: 'c3', label: 'Can use grep, sed, awk for text processing', done: false },
      { id: 'c4', label: 'Have written a script scheduled via cron', done: false },
      { id: 'c5', label: 'Know how to handle script arguments and exit codes', done: false },
    ],
    documentationLinks: [
      { id: 'gnu-bash-manual', label: 'GNU Bash Reference Manual', url: 'https://www.gnu.org/software/bash/manual/bash.html', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Exercism — Bash track', url: 'https://exercism.org/tracks/bash', type: 'article' },
      { id: 'p2', label: 'OverTheWire — Bandit wargame', url: 'https://overthewire.org/wargames/bandit/', type: 'article' },
    ],
    miniProjects: [
      'Write a backup script that archives a directory and prunes backups older than 7 days',
      'Build a health-check script that reports CPU, memory, and disk usage on a threshold breach',
      'Write a script that parses a log file and summarizes error counts by type',
      'Automate a repetitive setup task (e.g. new-user onboarding) end to end',
    ],
    interviewQuestions: [
      'What is the difference between > and >> in bash?',
      'How would you find and delete files older than 30 days using bash?',
      'What is the difference between a shell script and a cron job that runs it?',
      'How do you pass and validate arguments in a bash script?',
      'What does set -e do and why is it useful in scripts?',
    ],
    commonMistakes: [
      'Not quoting variables ("$var" vs $var), causing word-splitting bugs with spaces in filenames',
      'Writing scripts without checking exit codes, so failures go unnoticed',
      'Using rm -rf in scripts without careful path validation',
      'Forgetting to make scripts executable (chmod +x) or missing the shebang line',
    ],
    nextTopics: ['linux-fundamentals', 'python', 'cron-scheduler'],
  },

  python: {
    overview: 'Python for Automation covers using Python to script repetitive IT tasks — API calls, file processing, infrastructure automation, and reporting. Its readable syntax and enormous ecosystem of libraries make it the most common language for IT automation, DevOps tooling, and cloud SDKs (boto3, Azure SDK).',
    checklist: [
      { id: 'c1', label: 'Comfortable with core Python syntax: variables, loops, functions, data structures', done: false },
      { id: 'c2', label: 'Can read/write files and work with CSV/JSON data', done: false },
      { id: 'c3', label: 'Know how to use pip and virtual environments', done: false },
      { id: 'c4', label: 'Have made an HTTP API call using the requests library', done: false },
      { id: 'c5', label: 'Have written a script that automates a real task end-to-end', done: false },
    ],
    documentationLinks: [
      { id: 'python-docs', label: 'Python official documentation', url: 'https://docs.python.org/3/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'Exercism — Python track', url: 'https://exercism.org/tracks/python', type: 'article' },
      { id: 'p2', label: 'Codewars', url: 'https://www.codewars.com/', type: 'article' },
    ],
    miniProjects: [
      'Write a script that renames and organizes files in a folder by extension',
      'Build a script that pulls data from a public API and writes it to a CSV report',
      'Automate a system health check across multiple servers using SSH and Python',
      'Build a small CLI tool with argparse that performs a useful sysadmin task',
    ],
    interviewQuestions: [
      'What is the difference between a list and a tuple in Python?',
      'How do you manage dependencies for a Python project (pip, venv, requirements.txt)?',
      'How would you make an HTTP request and handle a failed response in Python?',
      'What is the difference between a script and a module in Python?',
      'How would you handle exceptions in a script that processes many files, so one failure doesn\'t stop the whole run?',
    ],
    commonMistakes: [
      'Not using a virtual environment, causing dependency conflicts across projects',
      'Catching broad Exception without distinguishing error types, hiding real bugs',
      'Hardcoding secrets/API keys directly in scripts instead of using environment variables',
      'Writing scripts with no logging, making failures hard to diagnose after the fact',
    ],
    nextTopics: ['automation', 'bash', 'aws'],
  },

  automation: {
    overview: 'IT Automation Concepts covers the mindset and tools for eliminating repetitive manual work — from simple scripts to configuration management tools like Ansible. As infrastructure grows, automation becomes the difference between an IT team that scales and one that drowns in tickets.',
    checklist: [
      { id: 'c1', label: 'Can identify repetitive tasks that are good automation candidates', done: false },
      { id: 'c2', label: 'Understand the difference between scripting and configuration management (Ansible, Puppet)', done: false },
      { id: 'c3', label: 'Know what idempotency means and why it matters in automation', done: false },
      { id: 'c4', label: 'Have automated at least one recurring manual task', done: false },
      { id: 'c5', label: 'Understand the basics of Infrastructure as Code (IaC)', done: false },
    ],
    documentationLinks: [
      { id: 'ansible-docs', label: 'Ansible Documentation', url: 'https://docs.ansible.com/', type: 'documentation' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'DigitalOcean — Ansible tutorials', url: 'https://www.digitalocean.com/community/tutorials', type: 'article' },
    ],
    miniProjects: [
      'Write an Ansible playbook that installs and configures Nginx on multiple lab VMs',
      'Automate a manual onboarding checklist into a single script or playbook',
      'Build a simple CI pipeline that automatically tests a script on every commit',
    ],
    interviewQuestions: [
      'What makes a task a good candidate for automation?',
      'What does idempotency mean and why does it matter for automation tools?',
      'What is the difference between a script and a configuration management tool like Ansible?',
      'What risks come with automating a process, and how do you mitigate them?',
      'How would you convince a team to invest time in automating a manual process?',
    ],
    commonMistakes: [
      'Automating a broken or poorly understood manual process, just making mistakes happen faster',
      'Writing automation without idempotency, causing repeated runs to cause damage or duplication',
      'Not adding logging or dry-run modes, making automated failures hard to diagnose',
      'Over-automating one-off tasks that would have been faster done manually',
    ],
    nextTopics: ['bash', 'python', 'powershell'],
  },

  'cron-scheduler': {
    overview: 'Cron (Linux) and Task Scheduler (Windows) let you run scripts and commands automatically on a schedule — nightly backups, log rotation, health checks, and report generation. Nearly every automation script eventually needs to run unattended, making scheduling a small but essential skill.',
    checklist: [
      { id: 'c1', label: 'Can read and write a crontab entry from memory', done: false },
      { id: 'c2', label: 'Understand the 5-field cron time syntax', done: false },
      { id: 'c3', label: 'Have created a scheduled task in Windows Task Scheduler', done: false },
      { id: 'c4', label: 'Know how to check cron/task logs when a job silently fails', done: false },
      { id: 'c5', label: 'Understand environment differences between an interactive shell and a cron job', done: false },
    ],
    documentationLinks: [
      { id: 'crontab-guru', label: 'crontab.guru — schedule expression reference', url: 'https://crontab.guru/', type: 'tool' },
    ],
    practiceLinks: [
      { id: 'p1', label: 'crontab.guru — interactive testing', url: 'https://crontab.guru/', type: 'tool' },
    ],
    miniProjects: [
      'Schedule a nightly backup script via cron and verify it runs unattended',
      'Create a Windows Task Scheduler job that runs a PowerShell script on login',
      'Build a log-rotation cron job that compresses and deletes old logs on a schedule',
    ],
    interviewQuestions: [
      'What are the 5 fields in a crontab entry and what does each represent?',
      'How would you schedule a job to run every 15 minutes?',
      'Why might a script that works fine manually fail when run by cron?',
      'How do you view the output/errors of a cron job that failed silently?',
      'What is the difference between cron and systemd timers?',
    ],
    commonMistakes: [
      'Assuming cron jobs inherit the same PATH and environment variables as an interactive shell',
      'Forgetting to redirect output/errors to a log file, so failures go unnoticed',
      'Using relative file paths in scripts that only work when run from a specific directory',
      'Not testing schedule syntax before deploying, causing jobs to run at the wrong time or not at all',
    ],
    nextTopics: ['bash', 'powershell', 'automation'],
  },
}
