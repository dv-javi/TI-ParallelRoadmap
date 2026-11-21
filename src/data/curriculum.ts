export const PROFICIENCY_LEVELS = [
  { level: 0, name: 'Principiante absoluto', milestone: 'Usar un equipo, navegar archivos y entender conceptos básicos sin asumir experiencia previa.' },
  { level: 1, name: 'Fundamentos', milestone: 'Explicar programación básica, terminal, sistemas y conceptos esenciales de red.' },
  { level: 2, name: 'En desarrollo', milestone: 'Administrar sistemas y redes pequeñas, automatizar tareas y aplicar controles básicos.' },
  { level: 3, name: 'Intermedio', milestone: 'Investigar alertas, analizar aplicaciones y configurar entornos de nube con criterio de seguridad.' },
  { level: 4, name: 'Práctica avanzada', milestone: 'Integrar evidencia, controles y documentación en ejercicios autorizados y reproducibles.' },
] as const

export type CurriculumResource = {
  id: string
  title: string
  url: string
  kind: 'video' | 'documentacion' | 'formacion' | 'certificacion'
  provider: string
  access: string
  note: string
}

export const CURRICULUM_RESOURCES: CurriculumResource[] = [
  { id: 'cs50', title: 'CS50x: Introducción a las ciencias de la computación', url: 'https://cs50.harvard.edu/x/', kind: 'formacion', provider: 'Harvard', access: 'OpenCourseWare gratuito', note: 'El acceso al curso es gratuito; las modalidades de certificado tienen condiciones propias del proveedor.' },
  { id: 'cs50-video', title: 'CS50x 2025 · Clase 1: C', url: 'https://www.youtube.com/watch?v=89cbCbWrM4U', kind: 'video', provider: 'Harvard CS50', access: 'Video gratuito', note: 'Clase del canal oficial de CS50; el curso OpenCourseWare actual está en el enlace de Harvard.' },
  { id: 'mit-shell', title: 'The Missing Semester · Shell', url: 'https://missing.csail.mit.edu/2026/course-shell/', kind: 'formacion', provider: 'MIT', access: 'Material y grabación gratuitos', note: 'Incluye notas, ejercicios y grabación; no es una certificación profesional.' },
  { id: 'python-docs', title: 'Tutorial oficial de Python', url: 'https://docs.python.org/3/tutorial/', kind: 'documentacion', provider: 'Python Software Foundation', access: 'Gratuito', note: 'El tutorial presupone nociones básicas de programación.' },
  { id: 'cisco-network-video', title: 'Network Fundamentals Explained · CCNA Basics', url: 'https://www.youtube.com/watch?v=u8AYAr0Fus8', kind: 'video', provider: 'Learn with Cisco', access: 'Video gratuito', note: 'Introducción oficial de Cisco a conceptos de redes.' },
  { id: 'cisco-ccst', title: 'Cisco Certified Support Technician · certificaciones', url: 'https://www.cisco.com/site/us/en/learn/training-certifications/certifications/support-technician/index.html', kind: 'certificacion', provider: 'Cisco', access: 'Preparación y examen por separado', note: 'CCST es una certificación profesional; completar cursos de preparación no la otorga.' },
  { id: 'cisco-intro-cyber', title: 'Introduction to Cybersecurity', url: 'https://www.netacad.com/courses/introduction-to-cybersecurity', kind: 'formacion', provider: 'Cisco Networking Academy', access: 'Curso autoguiado gratuito', note: 'Curso introductorio. No equivale a aprobar el examen de certificación CCST.' },
  { id: 'microsoft-cyber-basics', title: 'Describe the concepts of cybersecurity', url: 'https://learn.microsoft.com/en-us/training/paths/describe-basic-concepts-of-cybersecurity/', kind: 'formacion', provider: 'Microsoft Learn', access: 'Contenido de aprendizaje gratuito', note: 'Ruta introductoria. Completarla no otorga la certificación SC-900.' },
  { id: 'microsoft-sc900-video', title: 'SC-900 · introducción a seguridad, cumplimiento e identidad', url: 'https://www.youtube.com/watch?v=M-JJTIDCplo', kind: 'video', provider: 'Microsoft Learn', access: 'Video gratuito', note: 'Episodio oficial de preparación para SC-900.' },
  { id: 'microsoft-soc', title: 'Training for Security Operations Analysts', url: 'https://learn.microsoft.com/en-us/training/career-paths/security-operations-analyst', kind: 'formacion', provider: 'Microsoft Learn', access: 'Rutas de aprendizaje autoguiadas', note: 'Formación de producto para habilidades de operaciones; no reemplaza experiencia práctica ni un examen.' },
  { id: 'sc900-cert', title: 'Microsoft Certified: Security, Compliance, and Identity Fundamentals (SC-900)', url: 'https://learn.microsoft.com/en-us/credentials/certifications/security-compliance-and-identity-fundamentals/', kind: 'certificacion', provider: 'Microsoft', access: 'Examen profesional pagado', note: 'Precio publicado al revisar: US$99 en EE. UU.; cambia según país o región. La certificación requiere aprobar el examen.' },
  { id: 'ccst-cyber-exam', title: 'Cisco CCST Cybersecurity (100-160)', url: 'https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccst-cybersecurity.html', kind: 'certificacion', provider: 'Cisco', access: 'Examen profesional pagado', note: 'Precio publicado al revisar: US$125; precio regional puede variar. La credencial requiere aprobar el examen.' },
  { id: 'linux-docs', title: 'Documentación del kernel de Linux', url: 'https://docs.kernel.org/', kind: 'documentacion', provider: 'Linux Kernel', access: 'Gratuito', note: 'Referencia primaria de Linux; complementa la práctica guiada, no es un curso introductorio.' },
  { id: 'postgres-docs', title: 'Documentación de PostgreSQL', url: 'https://www.postgresql.org/docs/', kind: 'documentacion', provider: 'PostgreSQL Global Development Group', access: 'Gratuito', note: 'Manual oficial con tutorial y referencias por versión.' },
  { id: 'owasp-top10', title: 'OWASP Top 10 · versión 2025', url: 'https://owasp.org/projects/top-ten', kind: 'documentacion', provider: 'OWASP', access: 'Gratuito', note: 'Documento de concienciación sobre riesgos web; no es por sí solo una metodología de prueba completa.' },
  { id: 'owasp-wstg', title: 'OWASP Web Security Testing Guide', url: 'https://owasp.org/www-project-web-security-testing-guide/', kind: 'documentacion', provider: 'OWASP', access: 'Gratuito', note: 'Usar únicamente con autorización explícita o en laboratorios diseñados para pruebas.' },
  { id: 'mitre-attack', title: 'MITRE ATT&CK', url: 'https://attack.mitre.org/', kind: 'documentacion', provider: 'MITRE', access: 'Gratuito', note: 'Base de conocimiento de tácticas y técnicas observadas; no es una lista de pasos para atacar objetivos.' },
  { id: 'wireshark-docs', title: 'Documentación de Wireshark', url: 'https://www.wireshark.org/docs/', kind: 'documentacion', provider: 'Wireshark Foundation', access: 'Gratuito', note: 'Guía de usuario, filtros y manuales oficiales.' },
  { id: 'docker-docs', title: 'Documentación de Docker', url: 'https://docs.docker.com/', kind: 'documentacion', provider: 'Docker', access: 'Gratuito', note: 'Documentación oficial para construir, ejecutar y proteger contenedores.' },
]

export type CurriculumModule = {
  id: string
  title: string
  level: number
  summary: string
  objectives: string[]
  exercise: string
  topicIds: string[]
  resourceIds: string[]
}

export const CURRICULUM_MODULES: CurriculumModule[] = [
  {
    id: 'computer-systems', title: 'Computación y sistemas operativos', level: 0,
    summary: 'Reconoce las piezas de un equipo, el sistema operativo, archivos, procesos y permisos.',
    objectives: ['Distinguir CPU, memoria, almacenamiento y proceso.', 'Navegar archivos y consultar el estado del sistema.', 'Explicar por qué los permisos reducen el impacto de errores.'],
    exercise: 'Crea una máquina virtual aislada, documenta su sistema operativo y registra procesos, espacio en disco y permisos de una carpeta de prueba.',
    topicIds: ['hardware-fundamentals', 'windows-10-11', 'linux-fundamentals', 'macos-fundamentals', 'virtualization-fundamentals', 'virtualbox'],
    resourceIds: ['mit-shell', 'linux-docs'],
  },
  {
    id: 'programming-workflow', title: 'Programación y flujo de trabajo', level: 1,
    summary: 'Practica lógica, automatización pequeña, control de versiones y documentación reproducible.',
    objectives: ['Leer y modificar scripts sencillos.', 'Usar funciones, condicionales, ciclos y manejo básico de errores.', 'Registrar cambios con Git y explicar cómo reproducirlos.'],
    exercise: 'Escribe un script local que lea un archivo de texto, valide sus entradas y genere un resumen; guarda el código y las instrucciones en un repositorio Git.',
    topicIds: ['python', 'bash', 'powershell', 'automation', 'cron-scheduler', 'git', 'github'],
    resourceIds: ['cs50', 'cs50-video', 'python-docs', 'mit-shell'],
  },
  {
    id: 'networking-core', title: 'Redes y protocolos', level: 1,
    summary: 'Construye una base para entender tráfico, direccionamiento, servicios y segmentación.',
    objectives: ['Relacionar TCP/IP y OSI con tráfico observable.', 'Interpretar IPv4, IPv6, CIDR y rutas.', 'Explicar DNS, DHCP, NAT, VPN y reglas de firewall.'],
    exercise: 'En tu red doméstica o en un laboratorio propio, registra una consulta DNS y una conexión TCP; anota dirección, puerto y resultado. No escanees redes ajenas.',
    topicIds: ['networking-basics', 'osi-model', 'tcp-ip', 'ipv4', 'ipv6', 'subnetting', 'dns', 'dhcp', 'nat', 'vpn', 'firewalls', 'routing', 'switching', 'ssh'],
    resourceIds: ['cisco-network-video', 'cisco-ccst', 'wireshark-docs'],
  },
  {
    id: 'operations-admin', title: 'Administración y operación de TI', level: 2,
    summary: 'Administra identidades, políticas, servicios y solicitudes con controles y registros claros.',
    objectives: ['Describir cuentas, grupos y políticas de acceso.', 'Aplicar cambios con alcance, revisión y reversión.', 'Escribir notas útiles para tickets e incidentes.'],
    exercise: 'En un entorno propio de prueba, crea un usuario estándar, asígnale solo los permisos necesarios y documenta un cambio y su reversión.',
    topicIds: ['windows-server', 'active-directory', 'group-policy', 'microsoft-365', 'exchange', 'sharepoint', 'onedrive', 'azure-ad', 'itil', 'servicenow', 'troubleshooting', 'documentation'],
    resourceIds: ['microsoft-cyber-basics', 'cisco-ccst'],
  },
  {
    id: 'infrastructure-cloud', title: 'Virtualización, contenedores y nube', level: 3,
    summary: 'Conecta infraestructura virtual y servicios de nube con identidad, red y control de costos.',
    objectives: ['Diferenciar máquinas virtuales y contenedores.', 'Reconocer límites de confianza en redes de nube.', 'Aplicar mínimo privilegio y evitar exponer secretos.'],
    exercise: 'Despliega una aplicación de prueba sin datos sensibles en un contenedor local; documenta puertos expuestos, permisos y pasos para detenerlo.',
    topicIds: ['hyper-v', 'vmware', 'docker', 'docker-compose', 'kubernetes', 'azure', 'aws', 'iam', 'cloud-storage', 'cloud-networking', 'cloud-cost-management'],
    resourceIds: ['docker-docs', 'microsoft-soc'],
  },
  {
    id: 'security-foundations', title: 'Fundamentos de seguridad', level: 0,
    summary: 'Aplica principios defensivos: riesgo, identidad, protección de dispositivos y límites de autorización.',
    objectives: ['Explicar confidencialidad, integridad y disponibilidad.', 'Diferenciar autenticación y autorización.', 'Reconocer cuándo detener una prueba por falta de permiso.'],
    exercise: 'Haz un inventario de activos de un entorno personal de laboratorio y prioriza tres medidas de endurecimiento justificadas por riesgo.',
    topicIds: ['security-fundamentals', 'mfa', 'bitlocker', 'firewalls', 'ssh'],
    resourceIds: ['microsoft-cyber-basics', 'microsoft-sc900-video', 'cisco-intro-cyber', 'ccst-cyber-exam'],
  },
  {
    id: 'blue-team', title: 'Defensa, alertas y respuesta', level: 2,
    summary: 'Construye una rutina inicial de triage basada en eventos, evidencia, alcance y contención.',
    objectives: ['Describir el flujo de triage de una alerta.', 'Relacionar una hipótesis con eventos y fuentes de registro.', 'Documentar decisiones y preservar evidencia sin alterar el original.'],
    exercise: 'Analiza registros sintéticos o de tu laboratorio, crea una línea de tiempo breve y redacta un informe que separe hechos, hipótesis y acciones pendientes.',
    topicIds: ['siem', 'incident-management', 'linux-fundamentals', 'windows-server', 'powershell', 'troubleshooting', 'documentation'],
    resourceIds: ['microsoft-soc', 'mitre-attack', 'wireshark-docs', 'cisco-intro-cyber'],
  },
  {
    id: 'application-security', title: 'Seguridad de aplicaciones', level: 3,
    summary: 'Revisa riesgos de diseño, autenticación y entrada de datos en aplicaciones de laboratorio.',
    objectives: ['Usar OWASP Top 10 como mapa de riesgos, no como checklist de explotación.', 'Probar controles en una aplicación intencionalmente vulnerable.', 'Comunicar hallazgos con impacto y mitigación.'],
    exercise: 'Completa una práctica guiada en una aplicación deliberadamente vulnerable y entrega un informe con alcance autorizado, evidencia mínima y corrección propuesta.',
    topicIds: ['python', 'github', 'security-fundamentals', 'documentation'],
    resourceIds: ['owasp-top10', 'owasp-wstg', 'cs50'],
  },
  {
    id: 'cloud-security', title: 'Seguridad de nube e infraestructura', level: 3,
    summary: 'Asegura identidades, redes, almacenamiento y despliegues de laboratorio.',
    objectives: ['Revisar permisos e identidades de carga de trabajo.', 'Identificar exposición accidental de almacenamiento o secretos.', 'Relacionar telemetría de nube con respuesta a incidentes.'],
    exercise: 'Dibuja límites de confianza para una aplicación de laboratorio en nube y anota una política de mínimo privilegio y una alerta de exposición.',
    topicIds: ['azure', 'aws', 'iam', 'cloud-storage', 'cloud-networking', 'docker', 'docker-compose'],
    resourceIds: ['microsoft-soc', 'docker-docs', 'mitre-attack'],
  },
  {
    id: 'defensible-capstone', title: 'Práctica integradora y documentación', level: 4,
    summary: 'Integra una investigación defensiva pequeña y presenta límites, evidencia y recomendaciones.',
    objectives: ['Construir una línea de tiempo reproducible.', 'Priorizar medidas de contención y recuperación.', 'Explicar qué demuestra el ejercicio y qué no demuestra.'],
    exercise: 'Resuelve un escenario de incidente en un laboratorio autorizado y entrega un informe ejecutivo y técnico con evidencias redactadas, impacto, respuesta y lecciones aprendidas.',
    topicIds: ['siem', 'incident-management', 'documentation', 'communication', 'troubleshooting'],
    resourceIds: ['mitre-attack', 'microsoft-soc', 'ccst-cyber-exam'],
  },
]

export const CURRICULUM_PATHS = [
  {
    id: 'computer-science', title: 'Ciencias de la computación y fundamentos de TI',
    description: 'Una ruta abierta para aprender cómo funcionan los equipos, sistemas, redes y herramientas de ingeniería.',
    phaseGroups: [
      { title: 'Fase 1 · Fundamentos', moduleIds: ['computer-systems', 'programming-workflow'] },
      { title: 'Fase 2 · Sistemas y redes', moduleIds: ['networking-core', 'operations-admin'] },
      { title: 'Fase 3 · Infraestructura', moduleIds: ['infrastructure-cloud'] },
    ],
  },
  {
    id: 'cybersecurity', title: 'Ciberseguridad: de cero a defendible',
    description: 'Una ruta progresiva hacia fundamentos defensivos, análisis de alertas, seguridad de aplicaciones y nube.',
    phaseGroups: [
      { title: 'Fase 1 · Prerrequisitos técnicos', moduleIds: ['computer-systems', 'programming-workflow', 'networking-core'] },
      { title: 'Fase 2 · Principios defensivos', moduleIds: ['security-foundations'] },
      { title: 'Fase 3 · Blue Team y respuesta', moduleIds: ['blue-team'] },
      { title: 'Fase 4 · Aplicaciones y nube', moduleIds: ['application-security', 'cloud-security'] },
      { title: 'Fase 5 · Práctica avanzada', moduleIds: ['defensible-capstone'] },
    ],
  },
] as const

export const CERTIFICATION_PREPARATION = [
  {
    title: 'Cisco Certified Support Technician (CCST) Cybersecurity',
    level: 'Entrada',
    prep: 'Cisco Networking Academy ofrece preparación introductoria autoguiada; revisa disponibilidad e idioma en cada curso.',
    award: 'Certificación profesional de Cisco solo después de aprobar el examen 100-160. El curso o una insignia de finalización no la sustituyen.',
    price: 'US$125 publicado por Cisco para EE. UU.; puede variar por región.',
    resourceIds: ['cisco-intro-cyber', 'ccst-cyber-exam'],
  },
  {
    title: 'Microsoft Certified: Security, Compliance, and Identity Fundamentals (SC-900)',
    level: 'Principiante',
    prep: 'Las rutas de Microsoft Learn y los videos de preparación son materiales de estudio; completar una ruta no significa aprobar el examen.',
    award: 'Certificación profesional de Microsoft requiere aprobar el examen SC-900.',
    price: 'US$99 publicado para EE. UU.; el precio del examen depende del país o región.',
    resourceIds: ['microsoft-cyber-basics', 'microsoft-sc900-video', 'sc900-cert'],
  },
] as const

export function moduleTopicIds(pathId: string) {
  const path = CURRICULUM_PATHS.find((item) => item.id === pathId)
  const moduleIds = path?.phaseGroups.flatMap((phase) => phase.moduleIds) ?? []
  return [...new Set(moduleIds.flatMap((id) => CURRICULUM_MODULES.find((module) => module.id === id)?.topicIds ?? []))]
}

type ProgressTopic = { id: string; status: string }

export function getModuleProgress(module: CurriculumModule, topics: ProgressTopic[]) {
  const completed = module.topicIds.filter((id) => topics.find((topic) => topic.id === id)?.status === 'completed').length
  return { completed, total: module.topicIds.length, percent: module.topicIds.length ? Math.round(completed / module.topicIds.length * 100) : 0 }
}

export function getPathProgress(pathId: string, topics: ProgressTopic[]) {
  const ids = moduleTopicIds(pathId)
  const completed = ids.filter((id) => topics.find((topic) => topic.id === id)?.status === 'completed').length
  const path = CURRICULUM_PATHS.find((item) => item.id === pathId)
  const moduleIds = [...new Set(path?.phaseGroups.flatMap((phase) => phase.moduleIds) ?? [])]
  const completedModules = moduleIds.filter((id) => {
    const module = CURRICULUM_MODULES.find((item) => item.id === id)
    return !!module && getModuleProgress(module, topics).percent === 100
  }).length
  return { completed, total: ids.length, percent: ids.length ? Math.round(completed / ids.length * 100) : 0, completedModules, totalModules: moduleIds.length }
}

export function recommendPath(goal: string, domainScores: Record<string, { percent?: number }> | null | undefined) {
  if (goal.toLowerCase().includes('ciberseguridad')) return 'cybersecurity'
  const foundations = ['programacion', 'sistemas', 'redes']
  const average = foundations.reduce((sum, key) => sum + (domainScores?.[key]?.percent ?? 0), 0) / foundations.length
  return average < 60 ? 'computer-science' : 'cybersecurity'
}

export function nextPathTopic(pathId: string, topics: ProgressTopic[]) {
  return moduleTopicIds(pathId).find((id) => topics.find((topic) => topic.id === id)?.status !== 'completed') ?? null
}
