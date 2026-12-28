import { useEffect, useState } from 'react'
import { Header } from '../Header'
import { useScope } from './shared'
import { VariantA } from './VariantA'
import { VariantB } from './VariantB'
import { VariantC } from './VariantC'
import './prototype.scss'

// PROTOTYPE, throwaway: which layout makes ScopeCheck calm to use? Three variants, switched with ?variant=.
const VARIANTS = {
  A: ['Krok po kroku', 'Step by step', VariantA],
  B: ['Katalog z koszykiem', 'Catalog and cart', VariantB],
  C: ['Najpierw wynik', 'Result first', VariantC],
} as const
type Key = keyof typeof VARIANTS
const KEYS = Object.keys(VARIANTS) as Key[]

export function Prototype() {
  const s = useScope()
  const [key, setKey] = useState<Key>(
    () => KEYS.find((k) => k === new URLSearchParams(location.search).get('variant')) ?? 'A',
  )
  const [pl, en, Variant] = VARIANTS[key]
  const step = (d: number) => setKey((k) => KEYS[(KEYS.indexOf(k) + d + KEYS.length) % KEYS.length])

  useEffect(() => {
    document.documentElement.lang = s.lang
  }, [s.lang])
  useEffect(() => {
    try {
      history.replaceState(null, '', `?variant=${key}${location.hash}`)
    } catch {
      return
    }
  }, [key])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input, textarea, dialog')) return
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'ArrowRight') step(1)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="proto">
      <Header />
      <main>
        <Variant s={s} />
      </main>
      <nav className="switcher" aria-label="Prototype">
        <button type="button" aria-label={s.l('Poprzedni wariant', 'Previous variant')} onClick={() => step(-1)}>
          ‹
        </button>
        <span aria-live="polite">
          {key}: {s.l(pl, en)}
        </span>
        <button type="button" aria-label={s.l('Następny wariant', 'Next variant')} onClick={() => step(1)}>
          ›
        </button>
      </nav>
    </div>
  )
}
