import { feature } from '../core/catalog'
import { priceFrom } from '../core/estimate'
import type { Quote } from '../core/project'
import { BACKEND_LABELS, formatPrice, KIND_LABELS, translate } from '../i18n'
import { toHash, type Scope } from './link'

const FORM = { pl: 'https://jyn.com.pl/', en: 'https://jyn.com.pl/en/' }

export function toMessage(scope: Scope, { kind, backend, lines, total }: Quote, appUrl: string): string {
  const { lang, brief, answers } = scope
  const features = lines.map((line) => feature(line.id))
  const answered = features.flatMap((f) => f.questions).filter((q) => answers[q.id])

  return [
    brief.trim(),
    `${translate(lang, 'kind')}: ${translate(lang, KIND_LABELS[kind])}`,
    backend &&
      `${translate(lang, 'backend')} ${translate(lang, BACKEND_LABELS[backend])}${backend === 'build' ? ` (${translate(lang, 'experimental')})` : ''}`,
    `${translate(lang, 'scope')}: ${features.map((f) => f.name[lang]).join(', ')}`,
    `${translate(lang, 'hours', total)}, ${translate(lang, 'price', { price: formatPrice(lang, priceFrom(total)) })}`,
    answered.map((q) => `- ${q.text[lang]} ${translate(lang, answers[q.id])}`).join('\n'),
    `${translate(lang, 'fullScope')}: ${appUrl}${toHash(scope)}`,
  ]
    .filter(Boolean)
    .join('\n\n')
}

export const toEnquiry = (scope: Scope, quote: Quote, appUrl: string) => ({
  message: toMessage(scope, quote, appUrl),
  topic: quote.kind === 'website' ? 'website' : 'app',
})

export function contactUrl(scope: Scope, quote: Quote, appUrl: string): string {
  return `${FORM[scope.lang]}#${new URLSearchParams(toEnquiry(scope, quote, appUrl))}`
}
