import type { ProjectKind } from '../core/project'
import type { Lang } from '../core/types'
import { en } from './en'
import { pl, type MessageKey } from './pl'

const DICTIONARIES: Record<Lang, Record<MessageKey, string>> = { pl, en }

export const KIND_LABELS: Record<ProjectKind, MessageKey> = {
  app: 'kindApp',
  website: 'kindWebsite',
  extension: 'kindExtension',
}

export type Vars = Record<string, string | number>

export function translate(lang: Lang, key: MessageKey, vars: Vars = {}): string {
  return DICTIONARIES[lang][key].replace(/\{(\w+)\}/g, (whole, name: string) => String(vars[name] ?? whole))
}

/** Polish needs three forms: 1 pytanie, 2 pytania, 5 pytań. */
const QUESTION_FORMS: Record<Lang, Partial<Record<Intl.LDMLPluralRule, string>>> = {
  pl: { one: 'pytanie', few: 'pytania', many: 'pytań' },
  en: { one: 'question', other: 'questions' },
}

export function questionCount(lang: Lang, n: number): string {
  return `${n} ${QUESTION_FORMS[lang][new Intl.PluralRules(lang).select(n)]}`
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
