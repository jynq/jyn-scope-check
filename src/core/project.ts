import { BACKEND_ID, BASE_ID, feature, NEW_APP_ID } from './catalog'
import { estimate, HOURLY_RATE } from './estimate'
import type { Answers, Range } from './types'

export const PROJECT_KINDS = ['app', 'website', 'extension'] as const
export type ProjectKind = (typeof PROJECT_KINDS)[number]

export const BACKENDS = ['ready', 'later', 'build'] as const
export type Backend = (typeof BACKENDS)[number]

export const PRICE_LIST: Record<ProjectKind, number> = {
  app: 8000,
  website: 3000,
  extension: HOURLY_RATE,
}

const MIN_HOURS: Record<ProjectKind, number> = {
  app: PRICE_LIST.app / HOURLY_RATE,
  website: PRICE_LIST.website / HOURLY_RATE,
  extension: 0,
}

const SIMPLE_BACKEND_MAX_HOURS = 16

const WAITING_FOR_BACKEND: Range = { min: 16, max: 32 }

const WEBSITE_FEATURES = new Set([
  'landing',
  'cms',
  'languages',
  'map',
  'form',
  'gallery',
  'newsletter',
  'reviews',
  'analytics',
  'upload',
  'ai',
  BASE_ID,
])

export const isPickable = (id: string) => feature(id).group !== undefined
export const isService = (id: string) => feature(id).group === 'services'
export const fitsWebsite = (id: string) => WEBSITE_FEATURES.has(id) || isService(id)

export type Selection = {
  /** Recognised and picked features, without the ones switched off. */
  features: readonly string[]
  kind: ProjectKind | null
  backend: Backend | null
  answers: Answers
}

export type Line = { id: string; range: Range }

export type Quote = {
  kind: ProjectKind
  /** Null when the scope needs no backend at all. */
  backend: Backend | 'unknown' | null
  lines: Line[]
  total: Range
  raised: boolean
  /** Features too demanding for the simple backend on offer. Filled only when the backend is to be built. */
  beyondSimpleBackend: string[]
}

export function resolveKind(features: readonly string[], chosen: ProjectKind | null): ProjectKind {
  const picked = features.filter(isPickable)
  const website = picked.every(fitsWebsite)
  if (chosen === 'website' && !website) return 'app'
  if (chosen) return chosen
  if (picked.length > 0 && picked.every(isService)) return 'extension'
  return website && (picked.includes('landing') || picked.includes('cms')) ? 'website' : 'app'
}

function backendRange(features: readonly string[], backend: Backend | null): Range {
  if (backend === 'ready') return { min: 0, max: 0 }
  if (backend === 'later') return WAITING_FOR_BACKEND
  const total = { ...feature(BACKEND_ID).hours }
  for (const id of features) {
    total.min += feature(id).backend?.min ?? 0
    total.max += feature(id).backend?.max ?? 0
  }
  return backend === 'build' ? total : { min: 0, max: total.max }
}

export function quote({ features, kind: chosen, backend, answers }: Selection): Quote {
  const kind = resolveKind(features, chosen)
  const picked = features.filter(isPickable)
  const onlyServices = picked.every(isService)
  const needsBackend = kind !== 'website' && picked.some((id) => feature(id).backend)

  const ids = [
    ...(kind === 'app' && picked.length > 0 ? [NEW_APP_ID] : []),
    ...picked,
    ...(onlyServices ? [] : [BASE_ID]),
  ]
  const lines: Line[] = ids.map((id) => ({ id, range: estimate([id], answers) }))
  if (needsBackend && backend !== 'ready') lines.push({ id: BACKEND_ID, range: backendRange(picked, backend) })

  const sum = lines.reduce((a, { range }) => ({ min: a.min + range.min, max: a.max + range.max }), { min: 0, max: 0 })
  const floor = picked.length > 0 ? MIN_HOURS[kind] : 0
  return {
    kind,
    backend: needsBackend ? (backend ?? 'unknown') : null,
    lines,
    total: { min: Math.max(sum.min, floor), max: Math.max(sum.max, floor) },
    raised: sum.min < floor,
    beyondSimpleBackend:
      needsBackend && backend === 'build'
        ? picked.filter((id) => (feature(id).backend?.min ?? 0) > SIMPLE_BACKEND_MAX_HOURS)
        : [],
  }
}
