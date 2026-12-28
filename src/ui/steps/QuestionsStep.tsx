import { feature } from '../../core/catalog'
import { Hint } from '../Hint'
import { useStore } from '../store'
import type { ScopeView } from '../useScope'
import { useT } from '../useT'

export function QuestionsStep({ scope: { quote } }: { scope: ScopeView }) {
  const { lang, t } = useT()
  const answers = useStore((s) => s.answers)
  const answer = useStore((s) => s.answer)
  const questions = quote.lines.flatMap(({ id }) => feature(id).questions.map((q) => ({ ...q, from: id })))

  if (questions.length === 0) return <p className="lead">{t('noQuestions')}</p>

  return (
    <>
      <p className="lead">{t('questionsLead')}</p>
      <ul className="questions">
        {questions.map(({ id, text, hint, addsWhen, hours, from }) => (
          <li key={id}>
            <p>
              {text[lang]}
              <Hint id={`hint-${id}`} label={t('explain', { question: text[lang] })} text={hint[lang]} />
              <span className="muted">
                {t('questionHours', { name: feature(from).name[lang], answer: t(addsWhen), hours })}
              </span>
            </p>
            <div className="answers" role="group" aria-label={text[lang]}>
              {(['yes', 'no'] as const).map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={answers[id] === value}
                  onClick={() => answer(id, value)}
                >
                  {t(value)}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
