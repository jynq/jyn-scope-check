import { EXAMPLES } from '../i18n'
import { MAX_BRIEF } from '../share/link'
import { useStore } from './store'
import { useT } from './useT'

export function Brief() {
  const { lang, t } = useT()
  const brief = useStore((s) => s.brief)
  const setBrief = useStore((s) => s.setBrief)
  const startFrom = useStore((s) => s.startFrom)

  return (
    <div className="brief">
      <h1>{t('title')}</h1>
      <label htmlFor="brief">{t('brief')}</label>
      <textarea
        id="brief"
        rows={3}
        maxLength={MAX_BRIEF}
        placeholder={t('placeholder')}
        value={brief}
        onChange={(e) => setBrief(e.target.value)}
      />
      <ul className="examples" aria-label={t('examples')}>
        {EXAMPLES[lang].map((example) => (
          <li key={example}>
            <button type="button" onClick={() => startFrom(example)}>
              {example}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
