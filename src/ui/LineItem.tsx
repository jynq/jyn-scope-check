import { feature } from '../core/catalog'
import { estimate, openQuestions, priceFrom } from '../core/estimate'
import { isPickable } from '../core/project'
import type { Question, Text } from '../core/types'
import { formatPrice, questionCount } from '../i18n'
import { useStore } from './store'
import { useT } from './useT'

export function LineItem({ id, addedFor = [] }: { id: string; addedFor?: string[] }) {
  const { lang, t } = useT()
  const answers = useStore((s) => s.answers)
  const included = useStore((s) => !s.off.includes(id))
  const toggle = useStore((s) => s.toggle)
  const { name, screens, edgeCases, questions } = feature(id)
  const range = estimate([id], answers)
  const open = openQuestions(id, answers)

  return (
    <li className={included ? 'item' : 'item off'}>
      <label className="check">
        <input
          type="checkbox"
          aria-label={t('include', { name: name[lang] })}
          checked={included}
          disabled={!isPickable(id)}
          onChange={() => toggle(id)}
        />
      </label>
      <details>
        <summary>
          <span className="name">{name[lang]}</span>
          {included && open > 0 && <span className="open">{questionCount(lang, open)}</span>}
        </summary>
        <div className="details">
          {addedFor.length > 0 && (
            <p className="muted">{t('addedFor', { names: addedFor.map((x) => feature(x).name[lang]).join(', ') })}</p>
          )}
          <Checklist title={t('screens')} items={screens} />
          <Checklist title={t('edgeCases')} items={edgeCases} />
          <h2>{t('questions')}</h2>
          {questions.map((q) => (
            <QuestionRow key={q.id} question={q} />
          ))}
        </div>
      </details>
      <p className="cost">
        {t('hours', range)}
        <span className="muted">{t('price', { price: formatPrice(lang, priceFrom(range)) })}</span>
      </p>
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

function QuestionRow({ question: { id, text, hours } }: { question: Question }) {
  const { lang, t } = useT()
  const current = useStore((s) => s.answers[id])
  const answer = useStore((s) => s.answer)
  return (
    <div className="question" role="group" aria-label={text[lang]}>
      <p>
        {text[lang]}
        <span className="muted">{t('questionHours', { hours })}</span>
      </p>
      <div className="answers">
        {(['yes', 'no'] as const).map((value) => (
          <button key={value} type="button" aria-pressed={current === value} onClick={() => answer(id, value)}>
            {t(value)}
          </button>
        ))}
      </div>
    </div>
  )
}
