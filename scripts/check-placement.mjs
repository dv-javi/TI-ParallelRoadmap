import assert from 'node:assert/strict'
import { PLACEMENT_QUESTIONS, scorePlacement } from '../src/data/placement.ts'

const allCorrect = Object.fromEntries(PLACEMENT_QUESTIONS.map((question) => [question.id, question.answer]))
assert.deepEqual(scorePlacement(allCorrect), {
  correct: 10,
  total: 10,
  domains: {
    programacion: { correct: 2, total: 2, percent: 100 },
    sistemas: { correct: 2, total: 2, percent: 100 },
    redes: { correct: 2, total: 2, percent: 100 },
    web_y_datos: { correct: 2, total: 2, percent: 100 },
    seguridad: { correct: 2, total: 2, percent: 100 },
  },
  level: 4,
})
assert.equal(scorePlacement({}).level, 0)
assert.equal(scorePlacement({ 'prog-1': 1, 'prog-2': 1 }).domains.programacion.percent, 50)
console.log('Placement scoring checks passed.')
