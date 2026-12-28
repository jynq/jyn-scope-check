import { priceFrom } from '../core/estimate'
import { PRICE_LIST } from '../core/project'
import { formatPrice } from '../i18n'
import { STEPS } from './stepList'
import type { ScopeView } from './useScope'
import { useT } from './useT'

type Props = { scope: ScopeView; step: number; ready: boolean; onStep: (step: number) => void }

export function Dock({ scope: { quote }, step, ready, onStep }: Props) {
  const { lang, t } = useT()
  const { kind, total } = quote
  const start = t(kind === 'extension' ? 'perHour' : 'price', { price: formatPrice(lang, PRICE_LIST[kind]) })

  return (
    <div className="dock">
      <div>
        <output>
          <strong>{ready ? t('price', { price: formatPrice(lang, priceFrom(total)) }) : start}</strong>
          <span className="muted">{ready ? t('hours', total) : t('pickFirst')}</span>
        </output>
        {step > 0 && (
          <button type="button" className="button" onClick={() => onStep(step - 1)}>
            {t('back')}
          </button>
        )}
        {step < STEPS.length - 1 && (
          <button
            type="button"
            className="button primary"
            disabled={step > 0 && !ready}
            onClick={() => onStep(step + 1)}
          >
            {t('next')}
          </button>
        )}
      </div>
    </div>
  )
}
