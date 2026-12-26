import { translate, type Vars } from '../i18n'
import type { MessageKey } from '../i18n/pl'
import { useStore } from './store'

export function useT() {
  const lang = useStore((s) => s.lang)
  return { lang, t: (key: MessageKey, vars?: Vars) => translate(lang, key, vars) }
}
