import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const theme = JSON.parse(readFileSync('tema.json', 'utf8'))
function str(x, label) {
  assert(typeof x === 'string' && x.trim(), label + ' deve ter texto')
}
function index(n, length, label) {
  assert(
    Number.isInteger(n) && n >= 0 && n < length,
    label + ' fora do intervalo',
  )
}
function list(x, min, max, label) {
  assert(
    Array.isArray(x) && x.length >= min && x.length <= max,
    label + ' inválido',
  )
  x.forEach((t) => str(t, label))
}
str(theme.title, 'title')
str(theme.model, 'model')
assert(
  ['office', 'board'].includes(theme.world),
  'world deve ser office ou board',
)
assert.equal(theme.stations.length, 3)
for (const station of theme.stations)
  for (const field of ['name', 'role', 'info']) str(station[field], field)
list(theme.sources, 0, 100, 'sources')
assert(Array.isArray(theme.lessons) && theme.lessons.length)
for (const [i, lesson] of theme.lessons.entries()) {
  str(lesson.title, 'lesson.title')
  assert.equal(lesson.steps.length, 3, 'Use três passos por aula')
  for (const [j, base] of lesson.steps.entries()) {
    const id = 'Aula ' + (i + 1) + ', passo ' + (j + 1) + ' • '
    if (base.variant) {
      str(base.choice, id + 'choice')
      str(base.variant.choice, id + 'variant.choice')
      assert(base.choice !== base.variant.choice)
    }
    for (const s of base.variant
      ? [base, { ...base, ...base.variant }]
      : [base]) {
      for (const key of [
        'title',
        'text',
        'tip',
        'line',
        'token',
        'event',
        'detail',
      ])
        str(s[key], id + key)
      for (const key of ['before', 'after']) list(s[key], 0, 5, id + key)
      assert(
        [s.token, ...s.before, ...s.after].every(
          (x) => Array.from(x).length <= 8,
        ),
        id + 'máximo de 8 caracteres por peça',
      )
      index(s.speaker, 3, id + 'speaker')
      index(s.from, 4, id + 'from')
      index(s.to, 4, id + 'to')
      if (s.via != null) {
        index(s.via, 3, id + 'via')
        assert(
          !s.blocked && s.via !== s.from && s.via !== s.to,
          id + 'via requer uma estação intermediária distinta e trajeto livre',
        )
      }
      if (s.from === 3)
        assert(s.before.includes(s.token), id + 'peça ausente na saída')
      if (s.to === 3 && !s.blocked)
        assert(s.after.includes(s.token), id + 'peça ausente na chegada')
      for (const arr of [s.before, s.after])
        assert(
          new Set(arr).size === arr.length,
          id + 'use rótulos distintos nas peças',
        )
      assert(['row', 'stack'].includes(s.layout ?? 'row'), id + 'layout')
      assert(
        s.blocked === undefined || typeof s.blocked === 'boolean',
        id + 'blocked',
      )
    }
  }
  const q = lesson.quiz
  str(q.ask, 'ask')
  str(q.why, 'why')
  list(q.options, 2, 5, 'options')
  assert.equal(new Set(q.options).size, q.options.length)
  index(q.answer, q.options.length, 'answer')
  index(q.review, 3, 'review')
}
console.log('Roteiro válido •', theme.lessons.length, 'aula(s)')
