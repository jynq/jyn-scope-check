import { isFeatureId, isQuestionId } from '../core/catalog'
import { BACKENDS, isPickable, PROJECT_KINDS, type Backend, type ProjectKind } from '../core/project'
import type { Answer, Lang } from '../core/types'

export const MAX_BRIEF = 600

export type Scope = {
  lang: Lang
  brief: string
  answers: Record<string, Answer>
  off: string[]
  added: string[]
  kind: ProjectKind | null
  backend: Backend | null
}

/** Browsers never send the part after "#" to a server. */
export function toHash({ lang, brief, answers, off, added, kind, backend }: Scope): string {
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
  if (kind) params.set('kind', kind)
  if (backend) params.set('backend', backend)
  return `#${params}`
}

export function fromHash(hash: string): Scope | null {
  const params = new URLSearchParams(hash.replace(/^#/, ''))
  const brief = params.get('brief')?.slice(0, MAX_BRIEF)
  const list = (key: string) => params.get(key)?.split('~') ?? []
  const features = (key: string) => [...new Set(list(key).filter((id) => isFeatureId(id) && isPickable(id)))]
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
    kind: PROJECT_KINDS.find((k) => k === params.get('kind')) ?? null,
    backend: BACKENDS.find((b) => b === params.get('backend')) ?? null,
  }
}
