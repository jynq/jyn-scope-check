import { useState } from 'react'
import { feature } from '../../core/catalog'
import { isPickable } from '../../core/project'
import {
  Actions,
  BriefBox,
  Chip,
  Empty,
  Fine,
  GroupChips,
  Kinds,
  openText,
  Questions,
  Search,
  SizeChips,
  useFilters,
  type ScopeState,
} from './shared'

export function VariantB({ s }: { s: ScopeState }) {
  const f = useFilters()
  const [sheet, setSheet] = useState(false)
  const [asking, setAsking] = useState(false)
  const list = f.list(s)
  return (
    <div className="B">
      <div className="intro">
        <h1>{s.l('Złóż swój projekt', 'Put your project together')}</h1>
        <BriefBox s={s} rows={1} />
      </div>
      <div className="shop">
        <aside className="side">
          <Search s={s} f={f} />
          <h2>{s.l('Kategoria', 'Category')}</h2>
          <GroupChips s={s} f={f} />
          <h2>{s.l('Wielkość', 'Size')}</h2>
          <SizeChips s={s} f={f} />
          <div className="chips">
            <Chip on={f.only} onClick={() => f.setOnly(!f.only)}>
              {s.l('Tylko wybrane', 'Only selected')} <small>{s.real.length}</small>
            </Chip>
            {f.active && (
              <button type="button" className="link" onClick={f.reset}>
                {s.l('Wyczyść', 'Clear')}
              </button>
            )}
          </div>
        </aside>
        <div>
          <p className="hint count" role="status">
            {s.l(`Pokazuję ${list.length}`, `Showing ${list.length}`)}
          </p>
          <ul className="cards">
            {list.map((x) => (
              <li key={x.id} className={s.has(x.id) ? 'in' : ''}>
                <h3>{x.name[s.lang]}</h3>
                <p>{x.screens.map((y) => y[s.lang]).join(', ')}</p>
                <div>
                  <em>{s.t('hours', x.hours)}</em>
                  <button
                    type="button"
                    className={s.has(x.id) ? 'btn in' : 'btn'}
                    aria-pressed={s.has(x.id)}
                    aria-label={`${s.has(x.id) ? s.l('Dodane', 'Added') : s.l('Dodaj', 'Add')}: ${x.name[s.lang]}`}
                    onClick={() => s.flip(x.id)}
                  >
                    {s.has(x.id) ? s.l('Dodane', 'Added') : s.l('Dodaj', 'Add')}
                  </button>
                </div>
              </li>
            ))}
          </ul>
          {list.length === 0 && <Empty s={s} f={f} />}
        </div>
        <aside className={sheet ? 'cart open' : 'cart'}>
          <button type="button" className="carthead" aria-expanded={sheet} onClick={() => setSheet(!sheet)}>
            <span>
              <strong>{s.features.length ? s.from : s.l('Pusty zakres', 'Empty scope')}</strong>
              <small>
                {s.features.length
                  ? `${s.hours}, ${s.l('funkcje', 'features')}: ${s.real.length}`
                  : s.l('Dodaj pierwszą funkcję', 'Add the first feature')}
              </small>
            </span>
            <i aria-hidden="true" />
          </button>
          <div className="cartbody">
            <Kinds s={s} compact />
            <div className="chips tabs2">
              <Chip on={!asking} onClick={() => setAsking(false)}>
                {s.t('scope')}
              </Chip>
              <Chip on={asking} onClick={() => setAsking(true)}>
                {openText(s)}
              </Chip>
            </div>
            {asking ? (
              <Questions s={s} list={s.questions} />
            ) : (
              <ul className="mini">
                {s.ids.map((id) => (
                  <li key={id}>
                    <span>{feature(id).name[s.lang]}</span>
                    <em>{s.itemHours(id)}</em>
                    {isPickable(id) ? (
                      <button
                        type="button"
                        aria-label={`${s.l('Usuń', 'Remove')}: ${feature(id).name[s.lang]}`}
                        onClick={() => s.flip(id)}
                      >
                        ×
                      </button>
                    ) : (
                      <i />
                    )}
                  </li>
                ))}
              </ul>
            )}
            {s.features.length > 0 && <Actions s={s} />}
            <Fine s={s} />
          </div>
        </aside>
      </div>
    </div>
  )
}
