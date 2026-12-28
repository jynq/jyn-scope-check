import { feature } from '../core/catalog'
import { priceFrom } from '../core/estimate'
import { estimateProject, type ProjectKind } from '../core/project'
import type { Answer, Question } from '../core/types'
import { formatPrice, KIND_LABELS, translate } from '../i18n'
import { toHash, type Scope } from './link'

const FORM = { pl: 'https://jyn.com.pl/', en: 'https://jyn.com.pl/en/' }

/** A short message for the contact form. The checklists stay behind the link. */
export function toMessage(scope: Scope, ids: readonly string[], kind: ProjectKind, appUrl: string): string {
  const { lang, brief, answers } = scope
  const range = estimateProject(ids, answers, kind)
  const features = ids.map(feature)
  const line = (q: Question, answer?: Answer) => `- ${q.text[lang]} ${answer ? translate(lang, answer) : ''}`.trim()
  const answered = features.flatMap((f) => f.questions).filter((q) => answers[q.id])

  return [
    brief.trim(),
    `${translate(lang, 'kind')}: ${translate(lang, KIND_LABELS[kind])}`,
    `${translate(lang, 'scope')}: ${features.map((f) => f.name[lang]).join(', ')}`,
    `${translate(lang, 'hours', { min: range.min, max: range.max })}, ${translate(lang, 'priceNet', { price: formatPrice(lang, priceFrom(range)) })}`,
    answered.map((q) => line(q, answers[q.id])).join('\n'),
    `${translate(lang, 'fullScope')}: ${appUrl}${toHash(scope)}`,
  ]
    .filter(Boolean)
    .join('\n\n')
}

/** The form on jyn.com.pl reads `message` and `topic` from the part after "#" (contactPrefill.ts there). */
export function contactUrl(scope: Scope, ids: readonly string[], kind: ProjectKind, appUrl: string): string {
  const topic = kind === 'website' ? 'website' : 'app'
  return `${FORM[scope.lang]}#${new URLSearchParams({ message: toMessage(scope, ids, kind, appUrl), topic })}`
}
