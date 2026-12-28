import { useEffect, useMemo } from 'react'
import { priceFrom } from '../core/estimate'
import { estimateProject, fitsWebsite, PRICE_LIST, resolveKind, withProjectStart } from '../core/project'
import { recognize } from '../core/recognize'
import { formatPrice } from '../i18n'
import { Actions } from './Actions'
import { Brief } from './Brief'
import { Header } from './Header'
import { KindPicker } from './KindPicker'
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
  const chosenKind = useStore((s) => s.kind)
  const features = recognition.ids.filter((id) => !off.includes(id))
  const kind = resolveKind(features, chosenKind)
  const included = withProjectStart(features, kind)
  const total = estimateProject(included, answers, kind)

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
              <KindPicker kind={kind} websiteAllowed={fitsWebsite(features)} />
              <ul className="items">
                {withProjectStart(recognition.ids, kind).map((id) => (
                  <LineItem key={id} id={id} addedFor={recognition.addedFor[id]} />
                ))}
              </ul>
              <div className="total">
                <h2>{t('total')}</h2>
                <output>
                  <strong>{t('hours', { min: total.min, max: total.max })}</strong>{' '}
                  <span className="muted">{t('priceNet', { price: formatPrice(lang, priceFrom(total)) })}</span>
                </output>
                {total.raised && <p className="muted">{t('raised', { price: formatPrice(lang, PRICE_LIST[kind]) })}</p>}
              </div>
              <Actions ids={included} kind={kind} />
            </>
          )}
        </div>
      </main>
    </div>
  )
}
