import { expect, it } from 'vitest'
import { BASE_ID } from '../catalog'
import { recognize } from '../recognize'
import { EN, PL, type Brief } from './briefs'

function score(briefs: Brief[]) {
  let hits = 0
  let wrong = 0
  let missed = 0
  let exact = 0
  const failures: string[] = []
  for (const { text, expect: expected } of briefs) {
    const r = recognize(text)
    // An added feature counts when expected, and is neutral otherwise: it is explained on screen.
    const got = r.ids.filter((id) => id !== BASE_ID && (!(id in r.addedFor) || expected.includes(id)))
    const extra = got.filter((id) => !expected.includes(id))
    const lost = expected.filter((id) => !got.includes(id))
    hits += got.length - extra.length
    wrong += extra.length
    missed += lost.length
    if (!extra.length && !lost.length) exact++
    else failures.push(`${text}  | missed: ${lost.join(', ') || '-'} | extra: ${extra.join(', ') || '-'}`)
  }
  return { exact, total: briefs.length, precision: hits / (hits + wrong), recall: hits / (hits + missed), failures }
}

it.each([
  ['PL', PL, 0.8],
  ['EN', EN, 0.8],
])('recognises features in %s briefs', (lang, briefs, minRecall) => {
  const s = score(briefs)
  console.log(
    `${lang}: exact ${s.exact}/${s.total}, precision ${s.precision.toFixed(2)}, recall ${s.recall.toFixed(2)}\n  ${s.failures.join('\n  ')}`,
  )
  // A wrong item costs trust more than a missing one, so precision has the higher bar.
  expect(s.precision).toBeGreaterThanOrEqual(0.95)
  expect(s.recall).toBeGreaterThanOrEqual(minRecall)
})
