import { feature } from '../core/catalog'
import { priceFrom } from '../core/estimate'
import type { Quote } from '../core/project'
import type { Text } from '../core/types'
import { BACKEND_LABELS, formatPrice, KIND_LABELS, translate, type Vars } from '../i18n'
import type { MessageKey } from '../i18n/pl'
import type { Scope } from './link'

export function toMarkdown({ lang, brief, answers }: Scope, { kind, backend, lines, total }: Quote): string {
  const t = (key: MessageKey, vars?: Vars) => translate(lang, key, vars)
  const features = lines.map((line) => feature(line.id))
  const tasks = (items: Text[]) => items.map((i) => `- [ ] ${i[lang]}`).join('\n')
  const questions = features
    .flatMap((f) => f.questions)
    .map((q) => {
      const answer = answers[q.id]
      return `- ${q.text[lang]} ${answer ? `**${t(answer)}**` : '?'}`
    })

  return [
    `# ${t(KIND_LABELS[kind])}`,
    brief.trim(),
    `**${t('hours', total)}**, ${t('priceNet', { price: formatPrice(lang, priceFrom(total)) })}`,
    backend && `${t('backend')} ${t(BACKEND_LABELS[backend])}`,
    lines.map(({ id, range }) => `- ${feature(id).name[lang]}: ${t('hours', range)}`).join('\n'),
    `## ${t('screens')}\n\n${tasks(features.flatMap((f) => f.screens))}`,
    `## ${t('edgeCases')}\n\n${tasks(features.flatMap((f) => f.edgeCases))}`,
    questions.length > 0 && `## ${t('questions')}\n\n${questions.join('\n')}`,
  ]
    .filter(Boolean)
    .join('\n\n')
}
