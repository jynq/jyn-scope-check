import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { CATALOG, feature, GROUPS } from '../../core/catalog'
import { estimate, priceFrom } from '../../core/estimate'
import {
  estimateProject,
  fitsWebsite,
  isPickable,
  PRICE_LIST,
  PROJECT_KINDS,
  resolveKind,
  withProjectStart,
  type ProjectKind,
} from '../../core/project'
import { recognize } from '../../core/recognize'
import type { Feature, Group } from '../../core/types'
import { EXAMPLES, formatPrice, KIND_LABELS, questionCount } from '../../i18n'
import { contactUrl } from '../../share/contact'
import { toMarkdown } from '../../share/markdown'
import { useStore } from '../store'
import { useT } from '../useT'

export type Size = 'all' | 's' | 'm' | 'l'
export const ALL = CATALOG.filter((f) => f.group)
export const sizeOf = (f: Feature): Size => (f.hours.min <= 5 ? 's' : f.hours.min <= 10 ? 'm' : 'l')

export function useScope() {
  const s = useStore()
  const { lang, t } = useT()
  const l = (pl: string, en: string) => (lang === 'pl' ? pl : en)
  const rec = useMemo(() => recognize(s.brief, s.added), [s.brief, s.added])
  const chosen = rec.ids.filter((id) => !s.off.includes(id))
  const real = chosen.filter(isPickable)
  const features = real.length ? chosen : []
  const kind = resolveKind(features, s.kind)
  const ids = withProjectStart(features, kind)
  const total = estimateProject(ids, s.answers, kind)
  const questions = ids.flatMap((id) => feature(id).questions.map((q) => ({ ...q, from: id })))
  const open = questions.filter((q) => !s.answers[q.id])
  const price = (n: number) => l(`${formatPrice('pl', n)} zł`, `PLN ${formatPrice('en', n)}`)
  return {
    ...s,
    l,
    t,
    lang,
    rec,
    features,
    real,
    kind,
    ids,
    total,
    questions,
    open,
    price,
    from: `${l('od', 'from')} ${price(priceFrom(total))}`,
    hours: t('hours', { min: total.min, max: total.max }),
    has: (id: string) => features.includes(id),
    flip: (id: string) => s.pick(id, features.includes(id)),
    itemHours: (id: string) => t('hours', estimate([id], s.answers)),
    groupName: (g: Group) => t(g === 'contact' ? 'contactGroup' : g),
    websiteAllowed: fitsWebsite(features),
    contact: contactUrl(
      s,
      ids,
      kind,
      import.meta.env.MODE === 'preview' ? 'https://scope-check.jyn.com.pl/' : `${location.origin}${location.pathname}`,
    ),
    markdown: () => toMarkdown(s, ids, kind),
  }
}
export type ScopeState = ReturnType<typeof useScope>

export function useFilters() {
  const [group, setGroup] = useState<Group | 'all'>('all')
  const [size, setSize] = useState<Size>('all')
  const [text, setText] = useState('')
  const [only, setOnly] = useState(false)
  const reset = () => {
    setGroup('all')
    setSize('all')
    setText('')
    setOnly(false)
  }
  const active = group !== 'all' || size !== 'all' || text !== '' || only
  const plain = (x: string) => x.toLowerCase().replaceAll('ł', 'l').normalize('NFD').replace(/\p{M}/gu, '')
  const list = (s: ScopeState) =>
    ALL.filter(
      (f) =>
        (group === 'all' || f.group === group) &&
        (size === 'all' || sizeOf(f) === size) &&
        (!only || s.has(f.id)) &&
        plain([f.name, ...f.screens].map((x) => x[s.lang]).join(' ')).includes(plain(text.trim())),
    )
  return { group, setGroup, size, setSize, text, setText, only, setOnly, reset, active, list }
}
export type Filters = ReturnType<typeof useFilters>

export const Search = ({ s, f }: { s: ScopeState; f: Filters }) => (
  <input
    className="search"
    type="search"
    value={f.text}
    onChange={(e) => f.setText(e.target.value)}
    placeholder={s.l('Szukaj funkcji', 'Search features')}
    aria-label={s.l('Szukaj funkcji', 'Search features')}
  />
)

export const Chip = ({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) => (
  <button type="button" className="chip" aria-pressed={on} onClick={onClick}>
    {children}
  </button>
)

export const GroupChips = ({ s, f }: { s: ScopeState; f: Filters }) => (
  <div className="chips" role="group" aria-label={s.l('Kategoria', 'Category')}>
    <Chip on={f.group === 'all'} onClick={() => f.setGroup('all')}>
      {s.l('Wszystkie', 'All')} <small>{ALL.length}</small>
    </Chip>
    {GROUPS.map((g) => (
      <Chip key={g} on={f.group === g} onClick={() => f.setGroup(g)}>
        {s.groupName(g)} <small>{ALL.filter((x) => x.group === g).length}</small>
      </Chip>
    ))}
  </div>
)

export const SizeChips = ({ s, f }: { s: ScopeState; f: Filters }) => (
  <div className="chips" role="group" aria-label={s.l('Wielkość', 'Size')}>
    {(
      [
        ['all', 'Każda wielkość', 'Any size'],
        ['s', 'Do 5 godz.', 'Up to 5 h'],
        ['m', '6–10 godz.', '6–10 h'],
        ['l', 'Ponad 10 godz.', 'Over 10 h'],
      ] as const
    ).map(([k, pl, en]) => (
      <Chip key={k} on={f.size === k} onClick={() => f.setSize(k)}>
        {s.l(pl, en)}
      </Chip>
    ))}
  </div>
)

export const Empty = ({ s, f }: { s: ScopeState; f: Filters }) => (
  <p className="none">
    {s.l('Żadna funkcja nie pasuje do filtrów.', 'No feature matches the filters.')}{' '}
    <button type="button" className="link" onClick={f.reset}>
      {s.l('Wyczyść filtry', 'Clear filters')}
    </button>
  </p>
)

export function BriefBox({ s, rows = 2 }: { s: ScopeState; rows?: number }) {
  return (
    <div className="briefbox">
      <label htmlFor="brief">{s.t('brief')}</label>
      <textarea
        id="brief"
        rows={rows}
        maxLength={600}
        value={s.brief}
        placeholder={s.t('placeholder')}
        onChange={(e) => s.setBrief(e.target.value)}
      />
      {s.rec.excluded.length > 0 && (
        <p className="hint">
          {s.t('excluded', { names: s.rec.excluded.map((x) => feature(x).name[s.lang]).join(', ') })}
        </p>
      )}
      {s.rec.unknown.length > 0 && <p className="hint">{s.t('unknown', { words: s.rec.unknown.join(', ') })}</p>}
    </div>
  )
}

export const Examples = ({ s }: { s: ScopeState }) => (
  <div className="chips">
    {EXAMPLES[s.lang].map((e) => (
      <Chip key={e} on={s.brief === e} onClick={() => s.startFrom(e)}>
        {e}
      </Chip>
    ))}
  </div>
)

const KIND_TEXT: Record<ProjectKind, [string, string]> = {
  app: ['Panel, sklep, rezerwacje albo MVP', 'Panel, shop, booking or an MVP'],
  website: ['Wizytówka, landing page, blog', 'Business site, landing page, blog'],
  extension: ['Nowe funkcje w działającym projekcie', 'New features in a live project'],
}
export const Kinds = ({ s, compact }: { s: ScopeState; compact?: boolean }) => (
  <fieldset className={compact ? 'kindset compact' : 'kindset'}>
    <legend>{s.t('kind')}</legend>
    {PROJECT_KINDS.map((k) => (
      <label key={k} className="kindcard">
        <input
          type="radio"
          name="kind"
          checked={s.kind === k}
          disabled={k === 'website' && !s.websiteAllowed}
          onChange={() => s.setKind(k)}
        />
        <strong>{s.t(KIND_LABELS[k])}</strong>
        {!compact && <span>{s.l(...KIND_TEXT[k])}</span>}
        <em>
          {s.l('od', 'from')} {s.price(PRICE_LIST[k])}
          {k === 'extension' && s.l(' / godz.', ' / h')}
        </em>
      </label>
    ))}
    {!s.websiteAllowed && !compact && <p className="hint">{s.t('websiteBlocked')}</p>}
  </fieldset>
)

export function Questions({ s, list }: { s: ScopeState; list: ScopeState['questions'] }) {
  return (
    <ul className="qs">
      {list.map((q) => (
        <li key={q.id}>
          <p>
            {q.text[s.lang]}
            <small>
              {feature(q.from).name[s.lang]}, {s.t('questionHours', { hours: q.hours })}
            </small>
          </p>
          <div className="yn" role="group" aria-label={q.text[s.lang]}>
            {(['yes', 'no'] as const).map((v) => (
              <button key={v} type="button" aria-pressed={s.answers[q.id] === v} onClick={() => s.answer(q.id, v)}>
                {s.t(v)}
              </button>
            ))}
          </div>
        </li>
      ))}
    </ul>
  )
}

export function Actions({ s }: { s: ScopeState }) {
  const [done, setDone] = useState(false)
  useEffect(() => {
    if (done) {
      const x = setTimeout(() => setDone(false), 2000)
      return () => clearTimeout(x)
    }
  }, [done])
  return (
    <div className="acts">
      <a className="btn main" href={s.contact} target="_blank" rel="noopener">
        {s.t('contact')}
      </a>
      <button
        type="button"
        className="btn"
        onClick={() =>
          navigator.clipboard.writeText(s.markdown()).then(
            () => setDone(true),
            () => {},
          )
        }
      >
        {done ? s.t('copied') : s.t('copy')}
      </button>
    </div>
  )
}

export const Fine = ({ s }: { s: ScopeState }) => (
  <p className="hint">
    {s.l(
      'To orientacja, nie oferta. Ceny netto według cennika na jyn.com.pl.',
      'A guide, not an offer. Net prices from the jyn.com.pl price list.',
    )}
    {s.total.raised && ` ${s.t('raised', { price: formatPrice(s.lang, PRICE_LIST[s.kind]) })}`}
  </p>
)

export const openText = (s: ScopeState) =>
  s.open.length ? questionCount(s.lang, s.open.length) : s.l('komplet odpowiedzi', 'all answered')
