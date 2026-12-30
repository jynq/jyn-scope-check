import { create } from 'zustand'
import { feature } from '../core/catalog'
import { fitsWebsite, isPickable, type Backend, type ProjectKind } from '../core/project'
import { recognize } from '../core/recognize'
import type { Answer, Lang } from '../core/types'
import { embed } from '../embed'
import { EXAMPLES } from '../i18n'
import { fromHash, toHash, type Scope } from '../share/link'
import { load, save } from './storage'

function detectLang(): Lang {
  if (embed) return embed.lang
  const saved = load('lang')
  if (saved === 'pl' || saved === 'en') return saved
  return navigator.language.toLowerCase().startsWith('pl') ? 'pl' : 'en'
}

const EMPTY = { brief: '', answers: {}, off: [], added: [], kind: null, backend: null }

const linked = fromHash(location.hash)
export const openedFromLink = linked !== null

type Store = Scope & {
  aside: string[]
  autoLanding: boolean
  setLang: (lang: Lang) => void
  setBrief: (brief: string) => void
  startFrom: (brief: string) => void
  setKind: (kind: ProjectKind) => void
  setBackend: (backend: Backend) => void
  answer: (questionId: string, value: Answer) => void
  toggle: (featureId: string) => void
  open: (scope: Scope) => void
  clear: () => void
}

const without = (list: readonly string[], remove: readonly string[]) => list.filter((id) => !remove.includes(id))
const inScope = ({ brief, added, off }: Pick<Scope, 'brief' | 'added' | 'off'>) =>
  without(recognize(brief, added).ids, off).filter(isPickable)

export const useStore = create<Store>((set) => ({
  ...(linked ?? { ...EMPTY, lang: detectLang() }),
  aside: [],
  autoLanding: false,
  setLang: (lang) => {
    save('lang', lang)
    set((s) => {
      const example = EXAMPLES[s.lang].indexOf(s.brief)
      return { lang, brief: example < 0 ? s.brief : EXAMPLES[lang][example] }
    })
  },
  setBrief: (brief) => set({ brief }),
  startFrom: (brief) => set({ ...EMPTY, brief, aside: [], autoLanding: false }),
  setKind: (kind) =>
    set((s) => {
      if (kind !== 'website') {
        return {
          kind,
          off: without(s.off, s.aside),
          added: s.autoLanding ? without(s.added, ['landing']) : s.added,
          aside: [],
          autoLanding: false,
        }
      }
      const current = inScope(s)
      const aside = current.filter((id) => !fitsWebsite(id))
      const hasPages = current.includes('landing') || current.includes('cms')
      return {
        kind,
        aside: [...new Set([...s.aside, ...aside])],
        autoLanding: s.autoLanding || !hasPages,
        off: [...without(s.off, hasPages ? [] : ['landing']), ...aside],
        added: hasPages ? s.added : [...without(s.added, ['landing']), 'landing'],
      }
    }),
  setBackend: (backend) => set({ backend }),
  answer: (id, value) =>
    set(({ answers }) => {
      const { [id]: previous, ...rest } = answers
      return { answers: previous === value ? rest : { ...rest, [id]: value } }
    }),
  toggle: (id) =>
    set((s) => {
      if (inScope(s).includes(id)) return { added: without(s.added, [id]), off: [...s.off, id] }
      const back = [id, feature(id).needs ?? id]
      return { added: [...s.added, id], off: without(s.off, back), aside: without(s.aside, back) }
    }),
  open: (scope) => set({ ...scope, aside: [], autoLanding: false }),
  clear: () => set({ ...EMPTY, aside: [], autoLanding: false }),
}))

export const isTouched = (s: Store) =>
  [s.brief, s.kind, s.backend, s.added.length, s.off.length, Object.keys(s.answers).length].some(Boolean)

export function syncHash(): () => void {
  let timer: ReturnType<typeof setTimeout>
  const stop = useStore.subscribe((s) => {
    clearTimeout(timer)
    // Browsers rate-limit address changes, so typing is debounced.
    timer = setTimeout(
      () => history.replaceState(null, '', s.brief || s.added.length ? toHash(s) : location.pathname + location.search),
      300,
    )
  })
  const onHashChange = () => {
    const scope = fromHash(location.hash)
    if (scope) useStore.getState().open(scope)
  }
  addEventListener('hashchange', onHashChange)
  return () => {
    clearTimeout(timer)
    stop()
    removeEventListener('hashchange', onHashChange)
  }
}
