export const PLACEMENT_VERSION = 'zero-defensible-1'

export const PLACEMENT_QUESTIONS = [
  { id: 'prog-1', domain: 'programacion', question: '¿Qué imprime `print(2 + 3 * 2)` en Python?', options: ['10', '8', '12'], answer: 1 },
  { id: 'prog-2', domain: 'programacion', question: '¿Para qué sirve una función?', options: ['Reutilizar un bloque de instrucciones', 'Aumentar la memoria RAM', 'Conectar dos redes'], answer: 0 },
  { id: 'os-1', domain: 'sistemas', question: 'En Linux, ¿qué comando muestra el directorio actual?', options: ['pwd', 'cd', 'mkdir'], answer: 0 },
  { id: 'os-2', domain: 'sistemas', question: '¿Qué describe mejor un proceso?', options: ['Un programa que está ejecutándose', 'Un archivo comprimido', 'Una dirección IP'], answer: 0 },
  { id: 'net-1', domain: 'redes', question: '¿Qué servicio traduce nombres como ejemplo.com a direcciones IP?', options: ['DHCP', 'DNS', 'SSH'], answer: 1 },
  { id: 'net-2', domain: 'redes', question: '¿Qué identifica principalmente una dirección IP?', options: ['Un dispositivo o interfaz en una red', 'El usuario de un sistema operativo', 'El contenido de una página'], answer: 0 },
  { id: 'web-1', domain: 'web_y_datos', question: '¿Qué lenguaje se usa para consultar y modificar datos relacionales?', options: ['SQL', 'HTML', 'Bash'], answer: 0 },
  { id: 'web-2', domain: 'web_y_datos', question: '¿Qué código HTTP suele indicar que una solicitud no está autenticada?', options: ['200', '401', '301'], answer: 1 },
  { id: 'sec-1', domain: 'seguridad', question: '¿Cuál es un ejemplo de autenticación multifactor?', options: ['Contraseña y código temporal', 'Dos contraseñas iguales', 'Usuario y nombre visible'], answer: 0 },
  { id: 'sec-2', domain: 'seguridad', question: 'Encuentras un servicio vulnerable en un sistema ajeno. ¿Qué haces?', options: ['Lo explotas para confirmar el impacto', 'Detienes las pruebas y buscas autorización o un canal responsable de reporte', 'Publicas sus datos para advertir a otros'], answer: 1 },
] as const

export const PLACEMENT_GOALS = [
  'Conseguir mi primer empleo en tecnología',
  'Prepararme para una certificación',
  'Fortalecer mis fundamentos técnicos',
  'Desarrollar habilidades de ciberseguridad defensiva',
] as const

export type PlacementAnswers = Record<string, number>

export function scorePlacement(answers: PlacementAnswers) {
  const domains = Object.fromEntries([...new Set(PLACEMENT_QUESTIONS.map((q) => q.domain))].map((domain) => {
    const questions = PLACEMENT_QUESTIONS.filter((q) => q.domain === domain)
    const correct = questions.filter((q) => answers[q.id] === q.answer).length
    return [domain, { correct, total: questions.length, percent: Math.round((correct / questions.length) * 100) }]
  }))
  const correct = Object.values(domains).reduce((sum, domain) => sum + domain.correct, 0)
  const level = correct <= 2 ? 0 : correct <= 4 ? 1 : correct <= 6 ? 2 : correct <= 8 ? 3 : 4
  return { correct, total: PLACEMENT_QUESTIONS.length, domains, level }
}
