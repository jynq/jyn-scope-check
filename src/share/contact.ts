import { feature } from '../core/catalog'
import { estimate, priceFrom } from '../core/estimate'
import type { Answer, Question } from '../core/types'
import { formatPrice, translate } from '../i18n'
import { toHash, type Scope } from './link'

const FORM = { pl: 'https://jyn.com.pl/', en: 'https://jyn.com.pl/en/' }

/** A short message for the contact form. The checklists stay behind the link. */
export function toMessage(scope: Scope, ids: readonly string[], appUrl: string): string {
  const { lang, brief, answers } = scope
  const range = estimate(ids, answers)
  const features = ids.map(feature)
  const line = (q: Question, answer?: Answer) => `- ${q.text[lang]} ${answer ? translate(lang, answer) : ''}`.trim()
  const answered = features.flatMap((f) => f.questions).filter((q) => answers[q.id])

  return [
    brief.trim(),
    `${translate(lang, 'scope')}: ${features.map((f) => f.name[lang]).join(', ')}`,
    `${translate(lang, 'hours', range)}, ${translate(lang, 'priceNet', { price: formatPrice(lang, priceFrom(range)) })}`,
    answered.map((q) => line(q, answers[q.id])).join('\n'),
    `${translate(lang, 'fullScope')}: ${appUrl}${toHash(scope)}`,
  ]
    .filter(Boolean)
    .join('\n\n')
}

/** The form on jyn.com.pl reads `message` and `topic` from the part after "#" (contactPrefill.ts there). */
export function contactUrl(scope: Scope, ids: readonly string[], appUrl: string): string {
  const topic = ids.includes('landing') ? 'website' : 'app'
  return `${FORM[scope.lang]}#${new URLSearchParams({ message: toMessage(scope, ids, appUrl), topic })}`
}
