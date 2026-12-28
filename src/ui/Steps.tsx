import { STEPS } from './stepList'
import { useT } from './useT'

type Props = { current: number; ready: boolean; onSelect: (step: number) => void }

export function Steps({ current, ready, onSelect }: Props) {
  const { t } = useT()
  return (
    <nav aria-label={t('steps')}>
      <ol className="steps">
        {STEPS.map(({ key, label }, i) => (
          <li key={key} className={i <= current ? 'reached' : undefined}>
            <button
              type="button"
              aria-current={i === current ? 'step' : undefined}
              disabled={i > 1 && !ready}
              onClick={() => onSelect(i)}
            >
              <span className="dot">{i + 1}</span>
              {t(label)}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  )
}
