import { isFeatureId, isQuestionId } from '../core/catalog'
import type { Answer, Lang } from '../core/types'

export const MAX_BRIEF = 600

export type Scope = {
  lang: Lang
  brief: string
  answers: Record<string, Answer>
  /** Feature ids the visitor switched off. */
  off: string[]
  /** Feature ids picked by hand. */
  added: string[]
}

/** The scope lives after "#", which browsers never send to a server. */
export function toHash({ lang, brief, answers, off, added }: Scope): string {
  const params = new URLSearchParams({ lang, brief })
  const answered = (value: Answer) => Object.keys(answers).filter((id) => answers[id] === value)
  for (const [key, ids] of [
    ['yes', answered('yes')],
    ['no', answered('no')],
    ['off', off],
    ['add', added],
  ] as const) {
    if (ids.length) params.set(key, ids.join('~'))
  }
  return `#${params}`
}

/** A link can be edited by hand, so unknown ids are dropped and a hash with nothing in it is ignored. */
export function fromHash(hash: string): Scope | null {
  const params = new URLSearchParams(hash.replace(/^#/, ''))
  const brief = params.get('brief')?.slice(0, MAX_BRIEF)
  const list = (key: string) => params.get(key)?.split('~') ?? []
  const features = (key: string) => [...new Set(list(key).filter(isFeatureId))]
  const added = features('add')
  if (!brief && !added.length) return null
  const answers: Scope['answers'] = {}
  for (const value of ['yes', 'no'] as const) {
    for (const id of list(value).filter(isQuestionId)) answers[id] = value
  }
  return {
    lang: params.get('lang') === 'en' ? 'en' : 'pl',
    brief: brief ?? '',
    answers,
    off: features('off'),
    added,
  }
}
