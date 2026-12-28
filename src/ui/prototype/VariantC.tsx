import { useRef, useState } from 'react'
import { feature } from '../../core/catalog'
import { priceFrom } from '../../core/estimate'
import { isPickable } from '../../core/project'
import {
  Actions,
  BriefBox,
  Empty,
  Examples,
  Fine,
  GroupChips,
  Kinds,
  Questions,
  Search,
  useFilters,
  type ScopeState,
} from './shared'

type Tab = 'scope' | 'questions' | 'screens' | 'edges'

export function VariantC({ s }: { s: ScopeState }) {
  const f = useFilters()
  const dialog = useRef<HTMLDialogElement>(null)
  const [tab, setTab] = useState<Tab>('scope')
  const tabs: [Tab, string, number][] = [
    ['scope', s.t('scope'), s.ids.length],
    ['questions', s.l('Pytania', 'Questions'), s.open.length],
    ['screens', s.t('screens'), s.ids.flatMap((i) => feature(i).screens).length],
    ['edges', s.t('edgeCases'), s.ids.flatMap((i) => feature(i).edgeCases).length],
  ]
  const biggest = Math.max(1, ...s.ids.map((i) => feature(i).hours.min))
  return (
    <div className="C">
      <div className="ask">
        <h1>{s.t('title')}</h1>
        <BriefBox s={s} />
        <Examples s={s} />
      </div>
      {s.features.length === 0 ? (
        <p className="none">
          {s.t('empty')}{' '}
          <button type="button" className="link" onClick={() => dialog.current?.showModal()}>
            {s.l('Wybierz z listy', 'Pick from the list')}
          </button>
        </p>
      ) : (
        <>
          <div className="answer">
            <div>
              <p>{s.l('Szacunek', 'Estimate')}</p>
              <strong>{s.from}</strong>
              <p>
                {s.hours} {s.l('netto', 'net')}
              </p>
            </div>
            <Actions s={s} />
          </div>
          <Kinds s={s} compact />
          <div className="tabs" role="group" aria-label={s.t('scope')}>
            {tabs.map(([k, name, n]) => (
              <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)}>
                {name} <small>{n}</small>
              </button>
            ))}
          </div>
          <section className="panel">
            {tab === 'scope' && (
              <>
                <ul className="barlist">
                  {s.ids.map((id) => (
                    <li key={id}>
                      <span>{feature(id).name[s.lang]}</span>
                      <i>
                        <b style={{ width: `${(feature(id).hours.min / biggest) * 100}%` }} />
                      </i>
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
                        <span />
                      )}
                    </li>
                  ))}
                </ul>
                <button type="button" className="btn" onClick={() => dialog.current?.showModal()}>
                  {s.l('Dodaj funkcję', 'Add a feature')}
                </button>
              </>
            )}
            {tab === 'questions' && <Questions s={s} list={s.questions} />}
            {(tab === 'screens' || tab === 'edges') && (
              <div className="grouped">
                {s.ids.map((id) => (
                  <div key={id}>
                    <h3>{feature(id).name[s.lang]}</h3>
                    <ul className="dots">
                      {feature(id)[tab === 'screens' ? 'screens' : 'edgeCases'].map((x) => (
                        <li key={x.en}>{x[s.lang]}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </section>
          <Fine s={s} />
        </>
      )}
      <dialog
        ref={dialog}
        aria-label={s.l('Dodaj funkcję', 'Add a feature')}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      >
        <div className="dlg">
          <div className="dlgtop">
            <Search s={s} f={f} />
            <button type="button" className="btn main" onClick={() => dialog.current?.close()}>
              {s.l('Gotowe', 'Done')}
            </button>
          </div>
          <GroupChips s={s} f={f} />
          <ul className="cmd">
            {f.list(s).map((x) => (
              <li key={x.id}>
                <button type="button" aria-pressed={s.has(x.id)} onClick={() => s.flip(x.id)}>
                  <span>{x.name[s.lang]}</span>
                  <em>
                    {s.l('od', 'from')} {s.price(priceFrom(x.hours))}
                  </em>
                </button>
              </li>
            ))}
          </ul>
          {f.list(s).length === 0 && <Empty s={s} f={f} />}
        </div>
      </dialog>
    </div>
  )
}
