import assert from 'node:assert/strict'
import test from 'node:test'
import { factLessons, headingLessons } from '../src/readingLessons.js'

const lessons = [...factLessons, ...headingLessons]

// Regression keys for reviewed lessons. Letters represent the three verdicts.
// Heading positions are one-based here, as displayed to learners.
const keys = {
  'tool-library': 'FTFTNN',
  'night-buses': 'NTNFTF',
  orchard: 'FTNFTN',
  'seed-desk': 'TFFNFTTNNT',
  'costume-room': 'NTFTFFNTTN',
  'island-mail': 'FTTNNFTFNT',
  'rooftop-cinema': 'TNFNTFTTFN',
  'cooler-walks': 'NTFFNTTNFT',
  'bread-orders': 'FTTNFTFTNN',
  'river-cameras': 'TNFTFNFTNT',
  subtitles: 'FNFTTFNTNF',
  'pottery-trade': 'TNFFNTTFNF',
  'manuscript-dates': 'TNNFFTTFTN',
  'water-meters': 'FTNFTNFTTN',
  'memory-maps': 'FNTFTNTFFN',
  repair: '4251',
  'sound-map': '54136',
  archives: '361527',
  'walking-school': '436185',
  'market-crates': '642817',
  'book-hospital': '258463',
  'reef-model': '516384',
  'food-labels': '472581',
  'choir-distance': '354817',
  'flood-ledgers': '587132',
  'translation-stage': '352864',
  'museum-replicas': '637218'
}

function unique(values) {
  assert.equal(new Set(values.map(v => v.trim().toLowerCase())).size, values.length)
}

test('Unique routes, texts, prompts and explanations', () => {
  unique(lessons.map(l => l.id))
  unique(lessons.map(l => l.title))
  unique(lessons.flatMap(l => l.paragraphs.map(lines => lines.join(' '))))
  unique(factLessons.flatMap(l => l.questions.map(q => q.prompt)))
  unique(lessons.flatMap(l => l.questions.map(q => q.why)))
  assert.deepEqual(lessons.map(l => l.id).sort(), Object.keys(keys).sort())
})

for (const lesson of lessons) {
  test(lesson.id, () => {
    const { paragraphs, questions, headings, level, id } = lesson
    assert.match(id, /^[a-z0-9-]+$/)
    assert.ok([0, 1, 2].includes(level))
    const answers = questions.map(q => q.answer)
    if (headings) {
      assert.equal(questions.length, paragraphs.length)
      assert.equal(headings.length, questions.length + 2)
      assert.ok(headings.length <= 8)
      unique(headings)
      assert.equal(new Set(answers).size, answers.length)
      assert.ok(answers.every(a => Number.isInteger(a) && headings[a]))
      assert.equal(answers.map(a => a + 1).join(''), keys[id])
    } else {
      assert.deepEqual(new Set(answers), new Set(['True', 'False', 'Not Given']))
      assert.equal(answers.map(a => a[0]).join(''), keys[id])
    }
    questions.forEach((q, i) => {
      const [p, n] = headings ? [i, q.line] : q.evidence
      assert.ok(Number.isInteger(p) && Number.isInteger(n))
      assert.ok(paragraphs[p]?.[n]?.trim(), 'Missing evidence at ' + (i + 1))
      assert.ok(q.why.trim().length > 20)
      if (!headings) assert.ok(q.prompt.trim().length > 0)
    })
  })
}

test('Numeric comparisons use compatible units', () => {
  const bread = factLessons.find(l => l.id === 'bread-orders')
  const [unsold, baked, rates] = bread.paragraphs[3]
  const numbers = line => line.replaceAll(',', '').match(/\d+/g).map(Number)
  const production = numbers(baked)
  const percentages = numbers(unsold).map((n, i) => 100 * n / production[i])
  assert.deepEqual(percentages, [4, 3])
  assert.match(rates, /from four per cent to three per cent/)
  assert.equal(percentages[0] - percentages[1], 1)
  assert.equal(bread.questions[7].answer, 'True')
})
