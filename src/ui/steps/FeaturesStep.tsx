import { useState } from 'react'
import { CATALOG, feature, GROUPS } from '../../core/catalog'
import { fitsWebsite } from '../../core/project'
import { fold } from '../../core/text'
import type { Feature, Group } from '../../core/types'
import { GROUP_LABELS } from '../../i18n'
import type { MessageKey } from '../../i18n/pl'
import { Chip, Chips } from '../Chips'
import { useStore } from '../store'
import type { ScopeView } from '../useScope'
import { useT } from '../useT'

const PICKABLE = CATALOG.filter((f) => f.group)

const SIZES = { all: 'sizeAll', s: 'sizeS', m: 'sizeM', l: 'sizeL' } as const satisfies Record<string, MessageKey>
type Size = keyof typeof SIZES

const sizeOf = ({ hours }: Feature): Size => (hours.min <= 10 ? 's' : hours.min <= 20 ? 'm' : 'l')

const NO_FILTERS = { text: '', group: 'all' as Group | 'all', size: 'all' as Size, selected: false }

export function FeaturesStep({ scope: { recognition, features, quote } }: { scope: ScopeView }) {
  const { lang, t } = useT()
  const toggle = useStore((s) => s.toggle)
  const [filters, setFilters] = useState(NO_FILTERS)
  const change = (next: Partial<typeof NO_FILTERS>) => setFilters((now) => ({ ...now, ...next }))
  const { text, group, size, selected } = filters

  const available = quote.kind === 'website' ? PICKABLE.filter((f) => fitsWebsite(f.id)) : PICKABLE
  const groups = GROUPS.filter((g) => available.some((f) => f.group === g))
  const activeGroup = group !== 'all' && groups.includes(group) ? group : 'all'
  const shown = available.filter(
    (f) =>
      (activeGroup === 'all' || f.group === activeGroup) &&
      (size === 'all' || sizeOf(f) === size) &&
      (!selected || features.includes(f.id)) &&
      fold([f.name, ...f.screens].map((x) => x[lang]).join(' ')).includes(fold(text.trim())),
  )
  const selectedCount = available.filter((f) => features.includes(f.id)).length

  return (
    <>
      <input
        type="search"
        aria-label={t('search')}
        placeholder={t('search')}
        value={text}
        onChange={(e) => change({ text: e.target.value })}
      />
      <Chips label={t('category')}>
        <Chip pressed={activeGroup === 'all'} onClick={() => change({ group: 'all' })}>
          {t('all')} <small>{available.length}</small>
        </Chip>
        {groups.map((g) => (
          <Chip key={g} pressed={activeGroup === g} onClick={() => change({ group: g })}>
            {t(GROUP_LABELS[g])} <small>{available.filter((f) => f.group === g).length}</small>
          </Chip>
        ))}
      </Chips>
      <Chips label={t('size')}>
        <Chip pressed={selected} onClick={() => change({ selected: !selected })}>
          {t('onlySelected')} <small>{selectedCount}</small>
        </Chip>
        {(Object.keys(SIZES) as Size[]).map((s) => (
          <Chip key={s} pressed={size === s} onClick={() => change({ size: s })}>
            {t(SIZES[s])}
          </Chip>
        ))}
      </Chips>
      <p className="muted" role="status">
        {t('showing', { count: shown.length })}
      </p>

      {shown.length > 0 ? (
        <ul className="features">
          {shown.map(({ id, name, screens, hours }) => {
            const addedFor = features.includes(id) ? recognition.addedFor[id] : undefined
            return (
              <li key={id}>
                <label>
                  <input type="checkbox" checked={features.includes(id)} onChange={() => toggle(id)} />
                  <span>
                    <strong>{name[lang]}</strong>
                    <span className="muted">
                      {addedFor
                        ? t('addedFor', { names: addedFor.map((x) => feature(x).name[lang]).join(', ') })
                        : screens.map((s) => s[lang]).join(', ')}
                    </span>
                  </span>
                  <em>{t('hours', hours)}</em>
                </label>
              </li>
            )
          })}
        </ul>
      ) : (
        <p>
          {t('noMatch')}{' '}
          <button type="button" className="link" onClick={() => setFilters(NO_FILTERS)}>
            {t('clear')}
          </button>
        </p>
      )}
    </>
  )
}
