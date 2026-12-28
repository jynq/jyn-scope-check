import { feature, NEW_APP_ID } from './catalog'
import { estimate, HOURLY_RATE } from './estimate'
import type { Answers, Range } from './types'

export const PROJECT_KINDS = ['app', 'website', 'extension'] as const
export type ProjectKind = (typeof PROJECT_KINDS)[number]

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
  'base',
])

export const fitsWebsite = (ids: readonly string[]) => ids.every((id) => WEBSITE_FEATURES.has(id))

export function resolveKind(ids: readonly string[], chosen: ProjectKind | null): ProjectKind {
  if (chosen === 'website' && !fitsWebsite(ids)) return 'app'
  if (chosen) return chosen
  return fitsWebsite(ids) && (ids.includes('landing') || ids.includes('cms')) ? 'website' : 'app'
}

export const withProjectStart = (ids: readonly string[], kind: ProjectKind): string[] =>
  kind === 'app' && ids.length > 0 ? [NEW_APP_ID, ...ids] : [...ids]

export function estimateProject(
  ids: readonly string[],
  answers: Answers,
  kind: ProjectKind,
): Range & { raised: boolean } {
  const { min, max } = estimate(ids, answers)
  const floor = MIN_HOURS[kind]
  return { min: Math.max(min, floor), max: Math.max(max, floor), raised: min < floor }
}

export const isPickable = (id: string) => feature(id).group !== undefined
