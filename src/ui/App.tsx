import { useEffect, useMemo } from 'react'
import { estimate, priceFrom } from '../core/estimate'
import { recognize } from '../core/recognize'
import { formatPrice } from '../i18n'
import { Actions } from './Actions'
import { Brief } from './Brief'
import { Header } from './Header'
import { LineItem } from './LineItem'
import { Picker } from './Picker'
import { Recognized } from './Recognized'
import { syncHash, useStore } from './store'
import { useT } from './useT'

export function App() {
  const { lang, t } = useT()
  const brief = useStore((s) => s.brief)
  const answers = useStore((s) => s.answers)
  const off = useStore((s) => s.off)
  const added = useStore((s) => s.added)
  const recognition = useMemo(() => recognize(brief, added), [brief, added])
  const included = recognition.ids.filter((id) => !off.includes(id))
  const total = estimate(included, answers)

  useEffect(syncHash, [])
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <div className="app">
      <Header />
      <main>
        <div className="input">
          <Brief />
          <Picker inScope={included} />
        </div>
        <div className="scope">
          {recognition.ids.length === 0 ? (
            <p className="empty">{t('empty')}</p>
          ) : (
            <>
              {brief.trim() && <Recognized brief={brief} recognition={recognition} />}
              <ul className="items">
                {recognition.ids.map((id) => (
                  <LineItem key={id} id={id} addedFor={recognition.addedFor[id]} />
                ))}
              </ul>
              <div className="total">
                <h2>{t('total')}</h2>
                <output>
                  <strong>{t('hours', total)}</strong>{' '}
                  <span className="muted">{t('priceNet', { price: formatPrice(lang, priceFrom(total)) })}</span>
                </output>
              </div>
              <Actions ids={included} />
            </>
          )}
        </div>
      </main>
    </div>
  )
}
