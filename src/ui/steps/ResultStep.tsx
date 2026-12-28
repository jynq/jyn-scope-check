import { feature } from '../../core/catalog'
import { openQuestions, priceFrom } from '../../core/estimate'
import { isPickable, PRICE_LIST, type Line } from '../../core/project'
import type { Text } from '../../core/types'
import { formatPrice, KIND_LABELS } from '../../i18n'
import { Actions } from '../Actions'
import { useStore } from '../store'
import type { ScopeView } from '../useScope'
import { useT } from '../useT'

export function ResultStep({ scope: { quote } }: { scope: ScopeView }) {
  const { lang, t } = useT()
  const answers = useStore((s) => s.answers)
  const { kind, backend, lines, total, raised } = quote
  const open = lines.reduce((sum, { id }) => sum + openQuestions(id, answers), 0)

  return (
    <>
      <div className="summary">
        <p>{t(KIND_LABELS[kind])}</p>
        <strong>{t('priceNet', { price: formatPrice(lang, priceFrom(total)) })}</strong>
        <p>
          {t('hours', total)}
          {open > 0 && `, ${t('open', { count: open })}`}
        </p>
      </div>
      {raised && <p className="notice">{t('raised', { price: formatPrice(lang, PRICE_LIST[kind]) })}</p>}
      {(backend === 'unknown' || backend === 'later') && <p className="notice">{t('backendNotIncluded')}</p>}
      <ul className="lines">
        {lines.map((line) => (
          <LineDetails key={line.id} line={line} />
        ))}
      </ul>
      <Actions quote={quote} />
    </>
  )
}

function LineDetails({ line: { id, range } }: { line: Line }) {
  const { lang, t } = useT()
  const toggle = useStore((s) => s.toggle)
  const { name, screens, edgeCases } = feature(id)
  return (
    <li>
      <details>
        <summary>
          <span>{name[lang]}</span>
          <em>{t('hours', range)}</em>
        </summary>
        <Checklist title={t('screens')} items={screens} />
        <Checklist title={t('edgeCases')} items={edgeCases} />
        {isPickable(id) && (
          <button type="button" className="link" onClick={() => toggle(id)}>
            {t('remove')}
          </button>
        )}
      </details>
    </li>
  )
}

function Checklist({ title, items }: { title: string; items: Text[] }) {
  const { lang } = useT()
  return (
    <>
      <h2>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item.en}>{item[lang]}</li>
        ))}
      </ul>
    </>
  )
}
