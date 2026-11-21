import type { Language } from '@/lib/locale'

/** Original explanations with a practical context; topic-specific references remain in each lesson's Resources tab. */
export const LESSON_GUIDES: Record<string, Record<Language, string>> = {
  'hardware-fundamentals': {
    en: 'A computer is a set of components with different jobs: the CPU executes instructions, RAM holds active work, storage keeps data when power is off, and the motherboard connects everything. When diagnosing a fault, change one variable at a time: check power and connections, observe startup signals, then isolate memory, storage, and peripherals.',
    es: 'Una computadora reúne componentes con funciones distintas: la CPU ejecuta instrucciones, la RAM mantiene el trabajo activo, el almacenamiento conserva datos sin energía y la placa base conecta todo. Para diagnosticar una falla, cambia una variable a la vez: revisa energía y conexiones, observa el arranque y luego aísla memoria, almacenamiento y periféricos.',
  },
  'windows-10-11': {
    en: 'A Windows installation combines an edition, device drivers, updates, accounts, and security settings. A support technician should verify hardware requirements, back up user data, install from trusted media, apply updates, and confirm activation and recovery options before handing the device back.',
    es: 'Una instalación de Windows combina edición, controladores, actualizaciones, cuentas y ajustes de seguridad. Antes de entregar el equipo, verifica requisitos de hardware, respalda los datos, instala desde medios confiables, aplica actualizaciones y confirma activación y opciones de recuperación.',
  },
  'linux-fundamentals': {
    en: 'Linux systems expose files, processes, devices, and permissions through a common directory tree. The shell lets you inspect and combine small tools; start with read-only commands, identify the current user and path, and use elevated permissions only when a task requires them.',
    es: 'Linux presenta archivos, procesos, dispositivos y permisos dentro de un árbol común de directorios. La terminal permite inspeccionar y combinar herramientas pequeñas; comienza con comandos de solo lectura, identifica el usuario y la ruta actuales, y usa privilegios elevados únicamente cuando la tarea lo requiera.',
  },
  'macos-fundamentals': {
    en: 'macOS is built on a Unix foundation and adds Apple services, privacy controls, and device-management features. Learn how user accounts, FileVault, app permissions, updates, and recovery work together; in an organization, changes are often deployed through a mobile-device-management service.',
    es: 'macOS se basa en Unix y añade servicios de Apple, controles de privacidad y administración de dispositivos. Aprende cómo se relacionan las cuentas, FileVault, permisos de apps, actualizaciones y recuperación; en una organización, los cambios suelen distribuirse mediante una solución MDM.',
  },
  'networking-basics': {
    en: 'A network moves data between endpoints through links, switches, routers, and agreed protocols. When a connection fails, trace the path from the device outward: link status, address configuration, local gateway, name resolution, and finally the destination service.',
    es: 'Una red transporta datos entre dispositivos mediante enlaces, switches, routers y protocolos compartidos. Si falla una conexión, recorre el camino desde el equipo hacia afuera: enlace, configuración IP, puerta de enlace, resolución de nombres y, por último, el servicio de destino.',
  },
  'tcp-ip': {
    en: 'TCP/IP separates addressing and delivery into cooperating protocols. IP moves packets between networks, while TCP provides an ordered connection with acknowledgements and retransmission; UDP sends datagrams without that delivery guarantee. A browser request may use DNS first, then TCP and TLS for an HTTPS connection.',
    es: 'TCP/IP separa el direccionamiento y la entrega en protocolos que cooperan. IP mueve paquetes entre redes; TCP establece una conexión ordenada con confirmaciones y retransmisiones, mientras UDP envía datagramas sin esa garantía. Un navegador puede consultar DNS y luego usar TCP y TLS para conectarse por HTTPS.',
  },
  'osi-model': {
    en: 'The OSI model is a diagnostic map, not a literal blueprint of every network. Its layers help locate a fault: physical signal, link framing, IP routing, transport ports, and application behavior. For example, a working IP ping with a failed web page points the investigation above basic network reachability.',
    es: 'El modelo OSI es un mapa para diagnosticar, no un plano literal de todas las redes. Sus capas ayudan a ubicar fallas: señal física, tramas, rutas IP, puertos de transporte y comportamiento de la aplicación. Si responde un ping IP pero no carga una página, investiga por encima de la conectividad básica.',
  },
  'ipv4': {
    en: 'An IPv4 address is a 32-bit value written as four decimal octets. A prefix such as /24 marks which bits identify the network and which identify a host. Check the address, prefix, and default gateway together; an address alone does not prove that a device can reach another network.',
    es: 'Una dirección IPv4 es un valor de 32 bits escrito como cuatro octetos decimales. Un prefijo como /24 indica qué bits identifican la red y cuáles al equipo. Revisa juntos la dirección, el prefijo y la puerta de enlace: la dirección por sí sola no garantiza acceso a otras redes.',
  },
  'ipv6': {
    en: 'IPv6 expands addresses to 128 bits and uses hexadecimal groups, allowing a vastly larger address space. Devices can form addresses through configuration or router advertisements. Learn to recognize global, link-local, and loopback addresses, and remember that IPv6 connectivity and firewall policy must be checked separately from IPv4.',
    es: 'IPv6 amplía las direcciones a 128 bits y usa grupos hexadecimales para disponer de un espacio mucho mayor. Los equipos pueden formar direcciones mediante configuración o anuncios del router. Distingue direcciones globales, locales al enlace y loopback; la conectividad y el firewall IPv6 se revisan aparte de IPv4.',
  },
  'subnetting': {
    en: 'Subnetting divides an address block into smaller networks by extending the prefix. The prefix determines the block size and which addresses belong together; plan from the number of required subnets and hosts, then verify network, usable range, and broadcast boundaries before configuring devices.',
    es: 'El subnetting divide un bloque de direcciones en redes menores al ampliar el prefijo. El prefijo determina el tamaño del bloque y qué direcciones pertenecen a él; calcula cuántas subredes y hosts necesitas y verifica red, rango utilizable y broadcast antes de configurar.',
  },
  dns: {
    en: 'DNS is a distributed naming system: resolvers follow records such as A, AAAA, CNAME, and MX to find services for a domain. Results can be cached according to TTL. When a name fails, compare the configured resolver, returned record, cache, and authoritative data before changing settings.',
    es: 'DNS es un sistema distribuido de nombres: los resolvers consultan registros A, AAAA, CNAME o MX para localizar servicios de un dominio. Las respuestas pueden almacenarse en caché según su TTL. Si falla un nombre, compara el resolver, el registro recibido, la caché y los datos autoritativos antes de cambiar ajustes.',
  },
  dhcp: {
    en: 'DHCP leases network configuration to clients, commonly including an IP address, prefix, gateway, and DNS resolver. A client requests a lease and renews it over time. If a device has no valid lease, check the link, DHCP scope capacity, relay path, and reservations before assigning a manual address.',
    es: 'DHCP asigna temporalmente a los clientes una dirección IP, prefijo, gateway y resolver DNS. El cliente solicita una concesión y la renueva periódicamente. Si no obtiene una válida, revisa el enlace, la capacidad del ámbito, el relay y las reservas antes de configurar una IP manual.',
  },
  vpn: {
    en: 'A VPN creates an authenticated, encrypted tunnel across an untrusted network. The tunnel protects traffic between defined endpoints, but it does not make every device or destination safe. Check identity, routes, DNS behavior, allowed networks, and split-tunnel policy when diagnosing access.',
    es: 'Una VPN crea un túnel autenticado y cifrado sobre una red no confiable. Protege el tráfico entre extremos definidos, pero no vuelve seguros automáticamente todos los equipos o destinos. Para diagnosticar acceso, revisa identidad, rutas, DNS, redes permitidas y política de túnel dividido.',
  },
  nat: {
    en: 'Network address translation rewrites address information as traffic crosses a boundary, often allowing private IPv4 hosts to share a public address. Keep NAT distinct from firewall policy: translation changes packet addressing, while filtering decides whether traffic is allowed. Port mappings need a documented purpose and narrow scope.',
    es: 'La traducción de direcciones modifica datos de dirección cuando el tráfico cruza un límite; suele permitir que equipos IPv4 privados compartan una dirección pública. No confundas NAT con el firewall: NAT cambia direcciones y el filtrado decide qué tráfico se permite. Limita y documenta cada redirección de puertos.',
  },
  firewalls: {
    en: 'A firewall enforces traffic rules at a host or network boundary. Rules typically match direction, addresses, protocol, and port; the safest baseline allows only required flows and records why each exception exists. Test both the intended connection and the denied paths after a rule change.',
    es: 'Un firewall aplica reglas de tráfico en un equipo o límite de red. Las reglas suelen evaluar dirección, IP, protocolo y puerto; una base segura permite solo los flujos necesarios y documenta cada excepción. Tras un cambio, prueba tanto la conexión esperada como las rutas que deben bloquearse.',
  },
  routing: {
    en: 'Routers choose a next hop for each destination using a routing table and longest-prefix matching. A host first sends off-network traffic to its default gateway; routers then forward it toward a more specific or default route. Trace routes and inspect tables to find where the path diverges.',
    es: 'Los routers eligen el siguiente salto mediante una tabla y la coincidencia de prefijo más largo. Un host envía el tráfico externo a su gateway predeterminado; los routers lo reenvían por rutas más específicas o por la ruta por defecto. Inspecciona tablas y saltos para localizar dónde cambia el camino.',
  },
  switching: {
    en: 'An Ethernet switch learns source MAC addresses and forwards frames within a local network. VLANs create separate Layer 2 broadcast domains; traffic between them needs routing and policy. When a host cannot communicate, verify its switch port, VLAN assignment, link state, and the upstream gateway.',
    es: 'Un switch Ethernet aprende direcciones MAC de origen y reenvía tramas dentro de la red local. Las VLAN separan dominios de broadcast de capa 2; comunicarlas requiere routing y políticas. Si un host no conecta, verifica puerto, VLAN asignada, estado del enlace y gateway ascendente.',
  },
  ssh: {
    en: 'SSH provides encrypted remote login and command execution. Public-key authentication lets a server verify possession of a private key without sending it over the network. Protect private keys, verify host fingerprints, use least-privilege accounts, and disable access methods that the environment does not need.',
    es: 'SSH ofrece acceso remoto y ejecución de comandos cifrados. La autenticación con clave pública permite verificar una clave privada sin transmitirla por la red. Protege las claves privadas, verifica las huellas del servidor, usa cuentas con privilegios mínimos y deshabilita métodos que no sean necesarios.',
  },
  powershell: {
    en: 'PowerShell commands operate on structured objects rather than only text, which makes administration and reporting composable. Inspect a command with Get-Help, test it on a safe sample, and filter or select properties before exporting results. Use explicit scopes and avoid running scripts with broader privileges than needed.',
    es: 'PowerShell trabaja con objetos estructurados, no solo texto, por lo que permite encadenar tareas de administración y reportes. Consulta Get-Help, prueba con datos seguros y filtra propiedades antes de exportar. Define el alcance y evita ejecutar scripts con más privilegios de los necesarios.',
  },
  bash: {
    en: 'Bash combines commands through pipes, variables, conditions, and scripts. A reliable shell task checks its inputs and exit status, quotes paths that may contain spaces, and avoids destructive commands until the target is confirmed. Build a script from small commands you have tested independently.',
    es: 'Bash combina comandos mediante pipes, variables, condiciones y scripts. Una tarea segura valida entradas y códigos de salida, protege rutas con espacios entre comillas y evita acciones destructivas hasta confirmar el destino. Construye el script con comandos pequeños que ya probaste por separado.',
  },
  python: {
    en: 'Python automation turns repeatable work into a program: read input, validate it, transform data, and produce a result. Use the standard library where possible, handle expected errors, and make scripts safe to run twice. A small file-processing script should report malformed rows instead of silently changing them.',
    es: 'La automatización con Python convierte tareas repetibles en un programa: leer datos, validarlos, transformarlos y producir un resultado. Prefiere la biblioteca estándar, maneja errores previstos y procura que el script pueda ejecutarse dos veces sin daño. Un procesador de archivos debe reportar filas inválidas.',
  },
  automation: {
    en: 'Automation is useful when a task is repeatable, measurable, and safe to delegate to code. Define the desired end state, inputs, permissions, failure behavior, and audit trail first. Add a dry-run or test environment so an incorrect assumption does not become a large production change.',
    es: 'La automatización conviene cuando una tarea es repetible, medible y segura de delegar al código. Define primero el estado deseado, entradas, permisos, manejo de errores y registro de auditoría. Incluye simulación o entorno de prueba para que una suposición incorrecta no afecte producción.',
  },
  'cron-scheduler': {
    en: 'Schedulers run a command at a defined time or interval. Cron uses five time fields, while Windows Task Scheduler offers triggers, conditions, and account context. A scheduled job must use explicit paths, log its output, handle missed runs, and run under the least-privileged account that can complete it.',
    es: 'Los planificadores ejecutan comandos en horarios o intervalos definidos. Cron usa cinco campos de tiempo; el Programador de tareas de Windows ofrece desencadenadores, condiciones y contexto de cuenta. Usa rutas explícitas, registra resultados, define cómo recuperar ejecuciones omitidas y limita privilegios.',
  },
  'windows-server': {
    en: 'Windows Server provides shared infrastructure such as identity, file, and network services. Administration means managing roles, updates, access, backups, and event logs as one system. Before changing a service, document dependencies, test in a safe scope, and prepare a rollback path.',
    es: 'Windows Server ofrece infraestructura compartida, como servicios de identidad, archivos y red. Administrarlo implica gestionar roles, actualizaciones, accesos, respaldos y registros como un sistema. Antes de cambiar un servicio, documenta dependencias, prueba en un alcance seguro y prepara una reversión.',
  },
  'active-directory': {
    en: 'Active Directory Domain Services stores users, computers, groups, and policies in a domain directory. Authentication establishes an identity; authorization comes from group membership and permissions. Use organizational units to delegate and target policy, and verify replication and DNS when domain operations behave inconsistently.',
    es: 'Active Directory Domain Services almacena usuarios, equipos, grupos y políticas en un directorio de dominio. La autenticación establece identidad; la autorización depende de grupos y permisos. Usa unidades organizativas para delegar y aplicar políticas, y revisa replicación y DNS ante comportamientos inconsistentes.',
  },
  'group-policy': {
    en: 'Group Policy applies centrally managed settings to users and computers in a Windows domain. Scope and precedence determine which setting wins, so inspect links, inheritance, security filtering, and policy results before editing. Pilot a change on a small organizational unit and document how to reverse it.',
    es: 'Group Policy aplica ajustes centralizados a usuarios y equipos de un dominio Windows. El alcance y la precedencia determinan qué configuración prevalece; revisa vínculos, herencia, filtros de seguridad y resultados antes de editar. Prueba en una unidad organizativa pequeña y documenta la reversión.',
  },
  'microsoft-365': {
    en: 'Microsoft 365 administration connects identities, licenses, workloads, and service health. A license enables particular service plans but does not replace access controls. Verify the user, assigned license, workload settings, and audit events when a person cannot reach a service.',
    es: 'La administración de Microsoft 365 conecta identidades, licencias, cargas de trabajo y estado de los servicios. Una licencia habilita planes específicos, pero no sustituye controles de acceso. Si alguien no puede usar un servicio, verifica cuenta, licencia, configuración de la carga y auditoría.',
  },
  exchange: {
    en: 'Exchange Online manages mailboxes and mail flow in Microsoft 365. Delivery depends on recipient state, accepted domains, connectors, transport rules, and protection policies. Trace a message using timestamps and message IDs before changing a rule; preserve the original evidence when investigating suspicious mail.',
    es: 'Exchange Online administra buzones y flujo de correo en Microsoft 365. La entrega depende del destinatario, dominios aceptados, conectores, reglas de transporte y políticas de protección. Rastrea el mensaje con hora e identificador antes de cambiar reglas; conserva evidencia al investigar correo sospechoso.',
  },
  sharepoint: {
    en: 'SharePoint organizes sites, libraries, pages, and collaborative content. Access can come from a site, group, library, or item, so broad sharing links may bypass a user’s expected membership model. Prefer groups, review external sharing, and confirm inheritance before changing an individual file.',
    es: 'SharePoint organiza sitios, bibliotecas, páginas y contenido colaborativo. El acceso puede venir de un sitio, grupo, biblioteca o elemento; los enlaces amplios pueden saltarse el modelo de membresía esperado. Prefiere grupos, revisa el uso compartido externo y confirma herencia antes de cambiar un archivo.',
  },
  onedrive: {
    en: 'OneDrive synchronizes a user’s files across devices and Microsoft 365. Sync status, storage quota, file naming rules, and account sign-in all affect whether changes appear. Diagnose one file at a time, confirm its cloud status, and avoid deleting local copies until synchronization is verified.',
    es: 'OneDrive sincroniza archivos de una persona entre dispositivos y Microsoft 365. El estado de sincronización, cuota, nombres permitidos e inicio de sesión influyen en que aparezcan los cambios. Diagnostica un archivo a la vez, confirma su estado en la nube y no borres copias locales sin verificar.',
  },
  'azure-ad': {
    en: 'Microsoft Entra ID (formerly Azure AD) manages cloud identities, authentication, application access, and conditional access. A successful sign-in does not guarantee resource authorization. Check sign-in logs, assigned roles, group membership, and policy evaluation while granting only the access required for the task.',
    es: 'Microsoft Entra ID (antes Azure AD) administra identidades en la nube, autenticación, acceso a aplicaciones y acceso condicional. Un inicio de sesión correcto no garantiza autorización al recurso. Revisa registros, roles, grupos y evaluación de políticas; concede solo el acceso necesario.',
  },
  'virtualization-fundamentals': {
    en: 'Virtualization lets a hypervisor present isolated virtual computers on shared physical hardware. A VM has virtual CPU, memory, disks, and network interfaces, but still depends on the host’s capacity and security. Snapshots help with short experiments; they are not a substitute for backups.',
    es: 'La virtualización permite que un hipervisor presente equipos aislados sobre hardware físico compartido. Cada máquina virtual tiene CPU, memoria, discos y red virtuales, pero depende de capacidad y seguridad del host. Las instantáneas sirven para pruebas breves; no sustituyen respaldos.',
  },
  'hyper-v': {
    en: 'Hyper-V is Microsoft’s hypervisor for creating and managing virtual machines. VM generation, virtual switches, checkpoints, and resource allocation affect compatibility and connectivity. Keep test networks isolated when needed, and verify host requirements and recovery plans before relying on a VM for a service.',
    es: 'Hyper-V es el hipervisor de Microsoft para crear y administrar máquinas virtuales. La generación, switches virtuales, puntos de control y recursos afectan compatibilidad y red. Aísla redes de prueba cuando corresponda y verifica requisitos del host y recuperación antes de depender de una VM.',
  },
  virtualbox: {
    en: 'VirtualBox runs guest operating systems inside virtual machines on a desktop host. Allocate memory and CPU conservatively, attach trusted installation media, and choose the correct network mode for the lab. Shared folders and clipboard integration cross the guest boundary, so enable only what the exercise needs.',
    es: 'VirtualBox ejecuta sistemas invitados en máquinas virtuales sobre un equipo anfitrión. Asigna memoria y CPU con prudencia, usa medios confiables y elige el modo de red adecuado. Carpetas compartidas y portapapeles cruzan el límite entre invitado y host: habilítalos solo si la práctica los necesita.',
  },
  vmware: {
    en: 'VMware products provide hypervisor and virtualization-management capabilities across desktop and infrastructure environments. Understand the difference between a VM, its virtual network, and the management plane. Resource limits, snapshots, and access permissions should be planned so experiments cannot disrupt shared workloads.',
    es: 'Los productos VMware ofrecen hipervisores y administración de virtualización en equipos e infraestructura. Distingue la máquina virtual, su red virtual y el plano de administración. Planifica límites, instantáneas y permisos para que las pruebas no interrumpan cargas compartidas.',
  },
  docker: {
    en: 'Docker packages an application and its dependencies into an image that runs as a container. Containers share the host kernel, unlike full virtual machines, so image provenance, user privileges, mounted files, and exposed ports matter. Build small images and avoid placing credentials in image layers.',
    es: 'Docker empaqueta una aplicación y sus dependencias en una imagen que se ejecuta como contenedor. Comparte el kernel del host, a diferencia de una máquina virtual completa; por eso importan el origen de imagen, privilegios, volúmenes y puertos. Usa imágenes pequeñas y no incluyas credenciales.',
  },
  'docker-compose': {
    en: 'Docker Compose describes a multi-container application and its networks and volumes in one declarative file. Services can depend on one another, but startup order alone does not prove readiness. Keep secrets outside the compose file, expose only required ports, and inspect logs and health checks during troubleshooting.',
    es: 'Docker Compose describe en un archivo declarativo una aplicación de varios contenedores, sus redes y volúmenes. Los servicios pueden depender entre sí, pero el orden de arranque no garantiza disponibilidad. Mantén secretos fuera del archivo, publica solo puertos necesarios y revisa logs y health checks.',
  },
  kubernetes: {
    en: 'Kubernetes reconciles declared workloads with the actual cluster state. Pods run containers, Deployments manage replicas, and Services provide stable discovery. Desired state is not a security boundary: restrict permissions, network paths, secrets, and image sources, then inspect events when the cluster cannot converge.',
    es: 'Kubernetes reconcilia las cargas declaradas con el estado real del clúster. Los Pods ejecutan contenedores, Deployments gestionan réplicas y Services ofrecen descubrimiento estable. El estado deseado no es una frontera de seguridad: limita permisos, red, secretos e imágenes; revisa eventos si no converge.',
  },
  git: {
    en: 'Git records project history as commits and lets you work on parallel branches. A commit captures staged content; a merge combines histories, while a rebase replays commits onto another base. Inspect status and diffs before committing, and avoid rewriting shared history without coordination.',
    es: 'Git registra el historial mediante commits y permite trabajar en ramas paralelas. Un commit guarda el contenido preparado; merge combina historiales y rebase reaplica commits sobre otra base. Revisa estado y diferencias antes de confirmar, y no reescribas historial compartido sin coordinarlo.',
  },
  github: {
    en: 'GitHub hosts Git repositories and adds review, issue tracking, project planning, and automation workflows. A pull request is a proposed change that teammates can inspect before it is merged. Protect secrets, use branch protections, and read workflow permissions before allowing automation to modify a repository.',
    es: 'GitHub aloja repositorios Git y añade revisión, incidencias, planificación y automatización. Un pull request propone cambios para que el equipo los revise antes de integrarlos. Protege secretos, configura reglas de rama y revisa permisos de workflows antes de permitir que automaticen cambios.',
  },
  itil: {
    en: 'ITIL is guidance for managing IT-enabled services around value, practices, and continual improvement. An incident restores service, a problem investigates causes, and a change controls risk when modifying services. Use the framework to make work visible and consistent, not to add process without a clear benefit.',
    es: 'ITIL ofrece orientación para gestionar servicios de TI mediante valor, prácticas y mejora continua. Un incidente restaura el servicio, un problema investiga causas y un cambio controla riesgos al modificarlo. Usa el marco para dar visibilidad y consistencia, no para añadir procesos sin beneficio claro.',
  },
  servicenow: {
    en: 'ServiceNow models service work through records, forms, workflows, and role-based access. An incident should capture impact, urgency, symptoms, ownership, and resolution so the next technician can continue safely. Use the platform’s approved workflow and never store credentials or unnecessary personal data in ticket notes.',
    es: 'ServiceNow organiza el trabajo mediante registros, formularios, flujos y permisos por rol. Un incidente debe incluir impacto, urgencia, síntomas, responsable y resolución para que otro técnico continúe con seguridad. Sigue el flujo aprobado y no guardes credenciales ni datos personales innecesarios en notas.',
  },
  jira: {
    en: 'Jira tracks work as issues moving through a project workflow. Issue types, fields, transitions, and permissions shape how a team sees progress. Write a clear description and acceptance criteria, link related work, and keep status accurate so boards and reports represent reality.',
    es: 'Jira sigue el trabajo mediante incidencias que avanzan por un flujo de proyecto. Tipos, campos, transiciones y permisos determinan cómo se ve el progreso. Escribe una descripción y criterios de aceptación claros, relaciona tareas y mantén el estado actualizado para que tableros e informes reflejen la realidad.',
  },
  zendesk: {
    en: 'Zendesk organizes customer support conversations as tickets with ownership, priority, status, and context. Good triage separates the customer’s impact from the suspected cause and captures reproducible steps. Use macros and automations carefully, checking that they do not expose private information or send incorrect updates.',
    es: 'Zendesk organiza conversaciones de soporte como tickets con responsable, prioridad, estado y contexto. Un buen triage distingue el impacto para la persona de la causa probable y registra pasos reproducibles. Usa macros y automatizaciones con cuidado para no revelar datos ni enviar actualizaciones incorrectas.',
  },
  azure: {
    en: 'Azure is a cloud platform where subscriptions, resource groups, identities, networks, and services define ownership and boundaries. Deploying a resource also creates cost and security responsibilities. Use least privilege, tags, budgets, and approved regions; review the resource’s public exposure before sharing access.',
    es: 'Azure es una plataforma donde suscripciones, grupos de recursos, identidades, redes y servicios definen límites y responsables. Cada recurso también implica costos y responsabilidades de seguridad. Aplica mínimo privilegio, etiquetas, presupuestos y regiones aprobadas; revisa exposición pública antes de compartir acceso.',
  },
  aws: {
    en: 'AWS organizes cloud services under an account and region, with IAM policies controlling who can perform which actions on which resources. Start with managed services and narrow permissions, enable audit logging, and set budgets before experimenting so learning does not create unexpected exposure or charges.',
    es: 'AWS organiza servicios en cuentas y regiones; las políticas IAM controlan quién puede realizar qué acciones sobre qué recursos. Comienza con servicios administrados y permisos acotados, activa auditoría y define presupuestos antes de practicar para evitar exposición o cargos inesperados.',
  },
  iam: {
    en: 'Identity and access management connects principals, authentication, policies, and resources. A policy should grant only necessary actions on specific resources, and roles are preferable to long-lived shared credentials for workloads. Review effective permissions and audit activity after every access change.',
    es: 'La gestión de identidad y acceso conecta identidades, autenticación, políticas y recursos. Una política debe conceder solo las acciones necesarias sobre recursos concretos; para cargas de trabajo, prefiere roles antes que credenciales compartidas de larga duración. Revisa permisos efectivos y auditoría tras cada cambio.',
  },
  'cloud-storage': {
    en: 'Cloud storage keeps objects or files in provider-managed services with durability, access policies, and lifecycle controls. Public access is a deliberate exposure, not a harmless default. Classify data, restrict identities and network paths, encrypt where appropriate, and test recovery before relying on stored backups.',
    es: 'El almacenamiento en la nube conserva objetos o archivos con durabilidad, políticas de acceso y ciclos de vida administrados por el proveedor. El acceso público es una exposición deliberada, no un valor inocuo. Clasifica datos, limita identidades y red, cifra cuando corresponda y prueba recuperación.',
  },
  'cloud-networking': {
    en: 'Cloud networking uses virtual networks, subnets, routes, gateways, and security controls to connect workloads. Model trust boundaries before opening access: identify the source, destination, protocol, and business need. A private subnet is not automatically safe if identities or outbound routes remain broad.',
    es: 'La red en la nube usa redes virtuales, subredes, rutas, gateways y controles para conectar cargas. Modela límites de confianza antes de abrir acceso: identifica origen, destino, protocolo y necesidad. Una subred privada no es automáticamente segura si identidades o rutas de salida son amplias.',
  },
  'cloud-cost-management': {
    en: 'Cloud cost management starts with ownership, usage visibility, budgets, and alerts. Tags help attribute resources, while rightsizing and lifecycle policies reduce waste. A budget alert does not stop spending by itself, so set limits and shutdown schedules for lab resources and verify that they were removed.',
    es: 'La gestión de costos de nube comienza con responsables, visibilidad de uso, presupuestos y alertas. Las etiquetas atribuyen recursos; ajustar tamaños y ciclos de vida reduce desperdicio. Una alerta no detiene el gasto: limita recursos de laboratorio, programa apagados y confirma su eliminación.',
  },
  'security-fundamentals': {
    en: 'Security reduces risk to people, systems, and information. Confidentiality, integrity, and availability describe important protection goals; authentication verifies identity, while authorization decides what that identity may do. Work only within explicit permission, record evidence, and choose controls based on realistic threats.',
    es: 'La seguridad reduce riesgos para personas, sistemas e información. Confidencialidad, integridad y disponibilidad describen objetivos de protección; autenticación verifica identidad y autorización decide qué puede hacer. Trabaja solo con permiso explícito, registra evidencia y elige controles frente a amenazas reales.',
  },
  mfa: {
    en: 'Multi-factor authentication combines evidence from different factor classes, such as a memorized secret and a device-bound authenticator. It makes stolen passwords less useful but does not stop every phishing attack. Prefer phishing-resistant methods where supported, protect recovery options, and report unexpected prompts.',
    es: 'La autenticación multifactor combina pruebas de distintas categorías, como una contraseña y un autenticador vinculado al dispositivo. Reduce el valor de una contraseña robada, pero no detiene todo phishing. Prefiere métodos resistentes al phishing cuando estén disponibles, protege la recuperación y reporta solicitudes inesperadas.',
  },
  bitlocker: {
    en: 'BitLocker encrypts Windows volumes so data is harder to read if a device or drive is lost. Recovery depends on securely escrowed recovery keys and a healthy startup configuration. Verify key backup before changing TPM or boot settings; encryption cannot protect data from an attacker using an already unlocked session.',
    es: 'BitLocker cifra volúmenes de Windows para dificultar la lectura de datos si se pierde el equipo o disco. La recuperación depende de claves guardadas de forma segura y un arranque correcto. Verifica el respaldo de la clave antes de cambiar TPM o arranque; el cifrado no protege una sesión ya desbloqueada.',
  },
  siem: {
    en: 'A SIEM collects and correlates events to help analysts detect and investigate activity. Alerts are hypotheses, not proof: validate time, host, user, data source, and expected behavior, then scope related events. Preserve original records and document why an alert was escalated or closed.',
    es: 'Un SIEM recopila y correlaciona eventos para detectar e investigar actividad. Las alertas son hipótesis, no pruebas: valida hora, equipo, usuario, fuente y comportamiento esperado; después busca eventos relacionados. Conserva registros originales y documenta por qué escalas o cierras una alerta.',
  },
  'incident-management': {
    en: 'Incident response is a coordinated process to prepare, detect, analyze, contain, recover, and learn. Keep actions proportional to evidence and business impact; preserve logs and chain of custody while limiting further harm. Define roles and communication channels before an incident makes decisions urgent.',
    es: 'La respuesta a incidentes coordina preparación, detección, análisis, contención, recuperación y aprendizaje. Ajusta las acciones a evidencia e impacto; conserva registros y cadena de custodia mientras limitas daños. Define responsables y canales de comunicación antes de que la urgencia obligue a improvisar.',
  },
  troubleshooting: {
    en: 'Troubleshooting turns a symptom into a testable hypothesis. Clarify scope and recent changes, reproduce safely, gather evidence, change one factor at a time, and verify the result with the person affected. Record what worked and preserve a rollback option before making a broad change.',
    es: 'El diagnóstico convierte un síntoma en una hipótesis comprobable. Aclara alcance y cambios recientes, reproduce de forma segura, reúne evidencia, modifica una variable a la vez y verifica el resultado con la persona afectada. Registra la solución y conserva una opción de reversión antes de cambios amplios.',
  },
  communication: {
    en: 'Technical communication makes a problem and its next action clear to the intended audience. Separate observed facts from assumptions, explain impact in plain language, and confirm understanding. For a support update, state what is affected, what has been checked, what happens next, and when you will follow up.',
    es: 'La comunicación técnica aclara el problema y la siguiente acción para quien recibe el mensaje. Separa hechos observados de suposiciones, explica el impacto con lenguaje sencillo y confirma comprensión. En una actualización, indica qué falla, qué revisaste, qué sigue y cuándo volverás a informar.',
  },
  documentation: {
    en: 'Useful technical documentation helps another person repeat a task or make a safe decision. State audience, prerequisites, exact steps, expected results, risks, and rollback instructions. Keep examples current and test them from a clean starting point before publishing a procedure.',
    es: 'La documentación técnica útil permite que otra persona repita una tarea o decida con seguridad. Indica audiencia, requisitos, pasos exactos, resultados esperados, riesgos y reversión. Mantén ejemplos actuales y pruébalos desde un punto limpio antes de publicar un procedimiento.',
  },
  'soft-skills-general': {
    en: 'IT work depends on collaboration as much as technical skill: prioritizing requests, setting expectations, asking clarifying questions, and handing work over clearly. Practice listening before proposing a fix, then summarize the decision and owner so the next person knows what to do.',
    es: 'El trabajo de TI depende tanto de la colaboración como de la técnica: priorizar solicitudes, acordar expectativas, aclarar dudas y entregar tareas con contexto. Escucha antes de proponer una solución y resume la decisión y responsable para que la siguiente persona pueda continuar.',
  },
  'interview-preparation': {
    en: 'A strong technical interview answer explains the situation, your reasoning, the action you took, and how you verified the result. Use a real example, state your assumptions, and be honest about gaps. Practice troubleshooting aloud rather than memorizing a perfect-sounding script.',
    es: 'Una buena respuesta técnica explica la situación, tu razonamiento, la acción y cómo verificaste el resultado. Usa un ejemplo real, declara tus supuestos y sé honesto sobre lo que aún no sabes. Practica el diagnóstico en voz alta en lugar de memorizar un guion perfecto.',
  },
  'english-for-it': {
    en: 'A six-unit course in practical tech English. 1) Core vocabulary: issue (a general problem), incident (an event that needs response), outage (a service is unavailable), latency (delay), deployment (release to an environment). 2) Documentation: identify prerequisites, follow imperative steps, compare expected output with actual output, and note warnings. 3) Code: name variables with meaningful nouns (retryCount), functions with verbs (fetchUser), and describe parameters, return values, exceptions, and edge cases. 4) Git: write imperative commits (“Fix login timeout”), explain a pull request with What / Why / How to test, and ask specific review questions. 5) Tickets and teamwork: state impact, steps to reproduce, evidence, current status, owner, and next update. 6) Speaking: explain a bug, ask for clarification, and present a project using short, direct sentences. Study one unit, copy its example, then create your own version.',
    es: 'Curso práctico de inglés tecnológico en seis unidades. 1) Vocabulario: issue (problema general), incident (evento que requiere respuesta), outage (servicio no disponible), latency (demora), deployment (publicación en un entorno). 2) Documentación: identifica requisitos previos, sigue instrucciones, compara el resultado esperado con el real y registra advertencias. 3) Código: usa sustantivos claros para variables (retryCount), verbos para funciones (fetchUser) y aprende parameter, return value, exception y edge case. 4) Git: escribe commits en imperativo (“Fix login timeout”), describe un pull request con What / Why / How to test y formula preguntas específicas. 5) Tickets y equipo: comunica impacto, pasos para reproducir, evidencia, estado, responsable y próxima actualización. 6) Conversación: explica un error, pide aclaraciones y presenta un proyecto con frases cortas y directas. Estudia una unidad, adapta su ejemplo y crea uno propio.',
  },
  'resume-linkedin': {
    en: 'A technical résumé and LinkedIn profile should make verified skills and outcomes easy to scan. Describe projects with the problem, tools, your contribution, and evidence of the result; avoid claiming certifications or production experience you do not have. Tailor keywords to the role without copying its description.',
    es: 'Un currículum técnico y un perfil de LinkedIn deben mostrar habilidades verificables y resultados de forma clara. Describe proyectos con problema, herramientas, tu aporte y evidencia; no afirmes certificaciones ni experiencia de producción que no tienes. Adapta términos al puesto sin copiar su descripción.',
  },
}
