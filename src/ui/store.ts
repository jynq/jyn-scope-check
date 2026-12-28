import { create } from 'zustand'
import type { ProjectKind } from '../core/project'
import type { Answer, Lang } from '../core/types'
import { EXAMPLES } from '../i18n'
import { fromHash, toHash, type Scope } from '../share/link'
import { load, save } from './storage'

function detectLang(): Lang {
  const saved = load('lang')
  if (saved === 'pl' || saved === 'en') return saved
  return navigator.language.toLowerCase().startsWith('pl') ? 'pl' : 'en'
}

function initialScope(): Scope {
  const lang = detectLang()
  return fromHash(location.hash) ?? { lang, brief: EXAMPLES[lang][0], answers: {}, off: [], added: [], kind: null }
}

type Store = Scope & {
  setLang: (lang: Lang) => void
  setBrief: (brief: string) => void
  startFrom: (brief: string) => void
  setKind: (kind: ProjectKind) => void
  /** Choosing the same answer again clears it. */
  answer: (questionId: string, value: Answer) => void
  toggle: (featureId: string) => void
  /** Picks a feature by hand, or takes it out of the scope again. */
  pick: (featureId: string, inScope: boolean) => void
  open: (scope: Scope) => void
}

export const useStore = create<Store>((set) => ({
  ...initialScope(),
  setLang: (lang) => {
    save('lang', lang)
    // An untouched example changes language too. The visitor's own words never do.
    set((s) => {
      const example = EXAMPLES[s.lang].indexOf(s.brief)
      return { lang, brief: example < 0 ? s.brief : EXAMPLES[lang][example] }
    })
  },
  setBrief: (brief) => set({ brief }),
  startFrom: (brief) => set({ brief, answers: {}, off: [], added: [], kind: null }),
  setKind: (kind) => set({ kind }),
  answer: (id, value) =>
    set(({ answers }) => {
      const { [id]: previous, ...rest } = answers
      return { answers: previous === value ? rest : { ...rest, [id]: value } }
    }),
  toggle: (id) => set(({ off }) => ({ off: off.includes(id) ? off.filter((x) => x !== id) : [...off, id] })),
  pick: (id, inScope) =>
    set(({ off, added }) =>
      inScope
        ? { added: added.filter((x) => x !== id), off: [...off, id] }
        : { added: [...added.filter((x) => x !== id), id], off: off.filter((x) => x !== id) },
    ),
  open: (scope) => set(scope),
}))

/** Keeps the address in step with the scope, so a reload or a copied address brings it back. */
export function syncHash(): () => void {
  let timer: ReturnType<typeof setTimeout>
  const stop = useStore.subscribe((s) => {
    clearTimeout(timer)
    // Browsers limit how often the address may change, so typing waits for a pause.
    timer = setTimeout(
      () => history.replaceState(null, '', s.brief || s.added.length ? toHash(s) : location.pathname),
      300,
    )
  })
  if (import.meta.env.MODE === 'preview') stop()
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
