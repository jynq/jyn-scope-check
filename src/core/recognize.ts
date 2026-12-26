import { BASE_ID, CATALOG, feature } from './catalog'
import { fold, FILLER } from './text'

export type Mark = { start: number; end: number; negated: boolean }

export type Recognition = {
  /** Feature ids in catalog order. Empty when nothing was recognised. */
  ids: string[]
  /** Added feature -> the recognised features that need it. */
  addedFor: Record<string, string[]>
  /** Features the author explicitly ruled out. */
  excluded: string[]
  marks: Mark[]
  unknown: string[]
}

const NEGATION = /\b(?:bez|without|no|nie(?! (?:tylko|wiem))|not(?! (?:only|sure))|don.?t)\b/g
/** A negation reaches across "i" / "and", but stops at punctuation or at a word that starts a new thought. */
const NEGATION_ENDS = /[,.;:!?()\n]|\b(?:ale|lecz|z|ze|tylko|but|with|only|plus)\b/
const NEGATION_MAX_WORDS = 6

function negatedSpans(text: string): [number, number][] {
  return [...text.matchAll(NEGATION)].map((m) => {
    const from = m.index + m[0].length
    const rest = text.slice(from)
    const stop = rest.search(NEGATION_ENDS)
    const clause = stop < 0 ? rest : rest.slice(0, stop)
    const words = clause.match(new RegExp(`^(?:\\s*\\S+){0,${NEGATION_MAX_WORDS}}`))
    return [from, from + (words?.[0].length ?? 0)]
  })
}

/** `added` are features picked by hand. They win over a negation in the text. */
export function recognize(brief: string, added: readonly string[] = []): Recognition {
  const text = fold(brief)
  const negated = negatedSpans(text)
  const marks: Mark[] = []
  const found = new Set<string>()
  const excluded = new Set<string>()

  for (const { id, pattern } of CATALOG) {
    if (!pattern) continue
    for (const m of text.matchAll(pattern)) {
      const isNegated = negated.some(([from, to]) => m.index >= from && m.index < to)
      marks.push({ start: m.index, end: m.index + m[0].length, negated: isNegated })
      ;(isNegated ? excluded : found).add(id)
    }
  }
  // "No login" wins over another mention of login in the same brief.
  excluded.forEach((id) => found.delete(id))
  for (const id of added) {
    excluded.delete(id)
    found.add(id)
  }

  const addedFor: Record<string, string[]> = {}
  for (const id of found) {
    const needed = feature(id).needs
    if (needed && !found.has(needed)) (addedFor[needed] ??= []).push(id)
  }

  const ids = CATALOG.map((f) => f.id).filter((id) => found.has(id) || id in addedFor)
  if (ids.length) ids.push(BASE_ID)

  return {
    ids,
    addedFor,
    // A list that filtering brought back is in the scope, so it is not reported as left out.
    excluded: [...excluded].filter((id) => !(id in addedFor)),
    marks: mergeMarks(marks),
    unknown: unknownWords(brief, text, marks),
  }
}

function mergeMarks(marks: Mark[]): Mark[] {
  const sorted = marks.toSorted((a, b) => a.start - b.start || b.end - a.end)
  return sorted.filter((m, i) => !sorted.slice(0, i).some((p) => p.end > m.start))
}

function unknownWords(brief: string, text: string, marks: Mark[]): string[] {
  const words = [...text.matchAll(/[a-z0-9]{4,}/g)]
    .filter((m) => !FILLER.has(m[0]))
    .filter((m) => !marks.some((k) => m.index < k.end && m.index + m[0].length > k.start))
    .map((m) => brief.slice(m.index, m.index + m[0].length))
  return [...new Set(words)]
}
