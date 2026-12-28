import type { Backend, ProjectKind } from '../core/project'
import type { Group, Lang } from '../core/types'
import { en } from './en'
import { pl, type MessageKey } from './pl'

const DICTIONARIES: Record<Lang, Record<MessageKey, string>> = { pl, en }

export const KIND_LABELS = {
  app: 'kindApp',
  website: 'kindWebsite',
  extension: 'kindExtension',
} as const satisfies Record<ProjectKind, MessageKey>

export const BACKEND_LABELS = {
  ready: 'backendReady',
  later: 'backendLater',
  build: 'backendBuild',
  unknown: 'backendUnknown',
} as const satisfies Record<Backend | 'unknown', MessageKey>

export const GROUP_LABELS: Record<Group, MessageKey> = {
  data: 'data',
  people: 'people',
  sales: 'sales',
  contact: 'contactGroup',
  content: 'content',
  tech: 'tech',
  services: 'services',
}

export type Vars = Record<string, string | number>

export function translate(lang: Lang, key: MessageKey, vars: Vars = {}): string {
  return DICTIONARIES[lang][key].replace(/\{(\w+)\}/g, (whole, name: string) => String(vars[name] ?? whole))
}

export const formatPrice = (lang: Lang, value: number) => value.toLocaleString(lang === 'pl' ? 'pl-PL' : 'en-GB')

export const EXAMPLES: Record<Lang, string[]> = {
  pl: [
    'panel ról z eksportem CSV i filtrowaniem',
    'sklep B2B z płatnościami, ale bez logowania',
    'rezerwacja wizyt z przypomnieniem SMS',
  ],
  en: [
    'role panel with CSV export and filtering',
    'B2B shop with payments but without login',
    'appointment booking with SMS reminders',
  ],
}
