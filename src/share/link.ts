import { isFeatureId, isQuestionId } from '../core/catalog'
import type { Answer, Lang } from '../core/types'

export const MAX_BRIEF = 600

export type Scope = {
  lang: Lang
  brief: string
  answers: Record<string, Answer>
  /** Feature ids the visitor switched off. */
  off: string[]
}

/** The scope lives after "#", which browsers never send to a server. */
export function toHash({ lang, brief, answers, off }: Scope): string {
  const params = new URLSearchParams({ lang, brief })
  const answered = (value: Answer) => Object.keys(answers).filter((id) => answers[id] === value)
  for (const [key, ids] of [
    ['yes', answered('yes')],
    ['no', answered('no')],
    ['off', off],
  ] as const) {
    if (ids.length) params.set(key, ids.join('~'))
  }
  return `#${params}`
}

/** A link can be edited by hand, so unknown ids are dropped and a hash without a brief is ignored. */
export function fromHash(hash: string): Scope | null {
  const params = new URLSearchParams(hash.replace(/^#/, ''))
  const brief = params.get('brief')?.slice(0, MAX_BRIEF)
  if (!brief) return null
  const list = (key: string) => params.get(key)?.split('~') ?? []
  const answers: Scope['answers'] = {}
  for (const value of ['yes', 'no'] as const) {
    for (const id of list(value).filter(isQuestionId)) answers[id] = value
  }
  return {
    lang: params.get('lang') === 'en' ? 'en' : 'pl',
    brief,
    answers,
    off: [...new Set(list('off').filter(isFeatureId))],
  }
}
