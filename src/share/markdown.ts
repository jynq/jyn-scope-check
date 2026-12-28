import { feature } from '../core/catalog'
import { priceFrom } from '../core/estimate'
import { estimateProject, type ProjectKind } from '../core/project'
import type { Text } from '../core/types'
import { formatPrice, translate } from '../i18n'
import type { MessageKey } from '../i18n/pl'
import type { Scope } from './link'

export function toMarkdown({ lang, brief, answers }: Scope, ids: readonly string[], kind: ProjectKind): string {
  const t = (key: MessageKey, vars?: Record<string, string | number>) => translate(lang, key, vars)
  const range = estimateProject(ids, answers, kind)
  const features = ids.map(feature)
  const tasks = (items: Text[]) => items.map((i) => `- [ ] ${i[lang]}`).join('\n')
  const questions = features
    .flatMap((f) => f.questions)
    .map((q) => {
      const answer = answers[q.id]
      return `- ${q.text[lang]} ${answer ? `**${t(answer)}**` : '?'}`
    })

  return [
    `# ${features.map((f) => f.name[lang]).join(', ')}`,
    brief.trim(),
    `**${t('hours', { min: range.min, max: range.max })}**, ${t('priceNet', { price: formatPrice(lang, priceFrom(range)) })}`,
    `## ${t('screens')}\n\n${tasks(features.flatMap((f) => f.screens))}`,
    `## ${t('edgeCases')}\n\n${tasks(features.flatMap((f) => f.edgeCases))}`,
    `## ${t('questions')}\n\n${questions.join('\n')}`,
  ].join('\n\n')
}
