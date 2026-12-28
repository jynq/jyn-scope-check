import { useState } from 'react'
import { feature } from '../../core/catalog'
import { isPickable } from '../../core/project'
import {
  Actions,
  BriefBox,
  Empty,
  Examples,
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

export function VariantA({ s }: { s: ScopeState }) {
  const [step, setStep] = useState(0)
  const f = useFilters()
  const steps = [
    s.l('Projekt', 'Project'),
    s.l('Funkcje', 'Features'),
    s.l('Pytania', 'Questions'),
    s.l('Wynik', 'Result'),
  ]
  const go = (n: number) => {
    setStep(n)
    scrollTo({ top: 0 })
  }
  return (
    <div className="A">
      <ol className="steps">
        {steps.map((name, i) => (
          <li key={name}>
            <button
              type="button"
              aria-current={step === i ? 'step' : undefined}
              className={i < step ? 'past' : ''}
              onClick={() => go(i)}
            >
              <b>{i + 1}</b>
              {name}
            </button>
          </li>
        ))}
      </ol>
      <section className="panel">
        {step === 0 && (
          <>
            <h1>{s.l('Co budujemy?', 'What are we building?')}</h1>
            <BriefBox s={s} />
            <Examples s={s} />
            <Kinds s={s} />
          </>
        )}
        {step === 1 && (
          <>
            <h1>{s.l('Wybierz funkcje', 'Pick the features')}</h1>
            <Search s={s} f={f} />
            <GroupChips s={s} f={f} />
            <SizeChips s={s} f={f} />
            <ul className="picks">
              {f.list(s).map((x) => (
                <li key={x.id}>
                  <label>
                    <input type="checkbox" checked={s.has(x.id)} onChange={() => s.flip(x.id)} />
                    <span>
                      <strong>{x.name[s.lang]}</strong>
                      <small>{x.screens.map((y) => y[s.lang]).join(', ')}</small>
                    </span>
                    <em>{s.t('hours', x.hours)}</em>
                  </label>
                </li>
              ))}
            </ul>
            {f.list(s).length === 0 && <Empty s={s} f={f} />}
          </>
        )}
        {step === 2 && (
          <>
            <h1>{s.l('Kilka pytań', 'A few questions')}</h1>
            <p className="lead">
              {s.l(
                'Każda odpowiedź zawęża widełki. Możesz pominąć te, których nie znasz.',
                'Each answer narrows the range. Skip the ones you do not know.',
              )}
            </p>
            <Questions s={s} list={s.questions} />
          </>
        )}
        {step === 3 && (
          <>
            <h1>
              {s.from} {s.l('netto', 'net')}
            </h1>
            <p className="lead">
              {s.hours}, {openText(s)}
            </p>
            <ul className="lines">
              {s.ids.map((id) => (
                <li key={id}>
                  <details>
                    <summary>
                      {feature(id).name[s.lang]}
                      <em>{s.itemHours(id)}</em>
                    </summary>
                    <ul className="dots">
                      {[...feature(id).screens, ...feature(id).edgeCases].map((x) => (
                        <li key={x.en}>{x[s.lang]}</li>
                      ))}
                    </ul>
                    {isPickable(id) && (
                      <button type="button" className="link" onClick={() => s.flip(id)}>
                        {s.l('Usuń z zakresu', 'Remove')}
                      </button>
                    )}
                  </details>
                </li>
              ))}
            </ul>
            <Actions s={s} />
            <Fine s={s} />
          </>
        )}
      </section>
      <div className="dock">
        <div>
          <p>
            <strong>{s.features.length ? s.from : s.l('Wybierz funkcję', 'Pick a feature')}</strong>
            {s.features.length > 0 && <small>{s.hours}</small>}
          </p>
          {step > 0 && (
            <button type="button" className="btn" onClick={() => go(step - 1)}>
              {s.l('Wstecz', 'Back')}
            </button>
          )}
          {step < 3 && (
            <button
              type="button"
              className="btn main"
              disabled={step > 0 && !s.features.length}
              onClick={() => go(step + 1)}
            >
              {s.l('Dalej', 'Next')}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
