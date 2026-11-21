import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  CERTIFICATION_PREPARATION,
  CURRICULUM_MODULES,
  CURRICULUM_PATHS,
  CURRICULUM_RESOURCES,
  PROFICIENCY_LEVELS,
  getModuleProgress,
  getPathProgress,
  nextPathTopic,
  recommendPath,
} from '../src/data/curriculum.ts'

const topicsSource = readFileSync(new URL('../src/data/topics.ts', import.meta.url), 'utf8')
const topicIds = new Set([...topicsSource.matchAll(/\{ id: '([^']+)'/g)].map((match) => match[1]))
const moduleIds = new Set(CURRICULUM_MODULES.map((module) => module.id))
const resourceIds = new Set(CURRICULUM_RESOURCES.map((resource) => resource.id))

assert.equal(PROFICIENCY_LEVELS.length, 5)
for (const module of CURRICULUM_MODULES) {
  assert.ok(module.topicIds.length > 0, `${module.id} has lessons`)
  assert.ok(module.resourceIds.length > 0, `${module.id} has resources`)
  for (const id of module.topicIds) assert.ok(topicIds.has(id), `${module.id} references existing topic ${id}`)
  for (const id of module.resourceIds) assert.ok(resourceIds.has(id), `${module.id} references resource ${id}`)
}
for (const path of CURRICULUM_PATHS) {
  assert.ok(path.phaseGroups.length > 0, `${path.id} has phases`)
  for (const moduleId of path.phaseGroups.flatMap((phase) => phase.moduleIds)) assert.ok(moduleIds.has(moduleId), `${path.id} references module ${moduleId}`)
}
for (const resource of CURRICULUM_RESOURCES) assert.equal(new URL(resource.url).protocol, 'https:')
for (const cert of CERTIFICATION_PREPARATION) for (const id of cert.resourceIds) assert.ok(resourceIds.has(id), `${cert.title} references resource ${id}`)

assert.equal(recommendPath('Desarrollar habilidades de ciberseguridad defensiva', undefined), 'cybersecurity')
assert.equal(recommendPath('Conseguir mi primer empleo en tecnología', { programacion: { percent: 0 }, sistemas: { percent: 50 }, redes: { percent: 0 } }), 'computer-science')
assert.equal(recommendPath('Conseguir mi primer empleo en tecnología', { programacion: { percent: 100 }, sistemas: { percent: 100 }, redes: { percent: 100 } }), 'cybersecurity')

const noProgress = CURRICULUM_MODULES[0]
assert.deepEqual(getModuleProgress(noProgress, []), { completed: 0, total: noProgress.topicIds.length, percent: 0 })
const completedTopics = noProgress.topicIds.map((id) => ({ id, status: 'completed' }))
assert.equal(getModuleProgress(noProgress, completedTopics).percent, 100)
assert.equal(nextPathTopic('computer-science', completedTopics), CURRICULUM_MODULES[1].topicIds[0])
assert.equal(getPathProgress('computer-science', completedTopics).completedModules, 1)
console.log('Curriculum structure, references, links, recommendations, and progress checks passed.')
