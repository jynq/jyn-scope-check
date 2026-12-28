import { feature } from '../../core/catalog'
import { BACKENDS, fitsWebsite, isPickable, PRICE_LIST, PROJECT_KINDS } from '../../core/project'
import { BACKEND_LABELS, EXAMPLES, formatPrice, KIND_LABELS } from '../../i18n'
import { MAX_BRIEF } from '../../share/link'
import { BackendNotice } from '../BackendNotice'
import { Chip, Chips } from '../Chips'
import { Choice } from '../Choice'
import { useStore } from '../store'
import type { ScopeView } from '../useScope'
import { useT } from '../useT'

export function ProjectStep({ scope: { recognition, features, quote } }: { scope: ScopeView }) {
  const { lang, t } = useT()
  const { brief, added, kind: chosenKind, aside, setBrief, startFrom, setKind } = useStore()
  const names = (ids: readonly string[]) => ids.map((id) => feature(id).name[lang]).join(', ')
  const picked = features.filter(isPickable)
  const found = picked.filter((id) => !added.includes(id))

  return (
    <>
      <div className="field">
        <label htmlFor="brief">{t('brief')}</label>
        <textarea
          id="brief"
          rows={2}
          maxLength={MAX_BRIEF}
          placeholder={t('placeholder')}
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
        />
        {found.length > 0 && <p className="muted">{t('found', { names: names(found) })}</p>}
        {recognition.excluded.length > 0 && (
          <p className="muted">{t('excluded', { names: names(recognition.excluded) })}</p>
        )}
        {recognition.unknown.length > 0 && (
          <p className="muted">{t('unknown', { words: recognition.unknown.join(', ') })}</p>
        )}
      </div>

      <Chips label={t('examples')}>
        {EXAMPLES[lang].map((example) => (
          <Chip key={example} pressed={brief === example} onClick={() => startFrom(example)}>
            {example}
          </Chip>
        ))}
      </Chips>

      <Choice
        name="kind"
        legend={t('kind')}
        value={quote.kind}
        onChange={setKind}
        options={PROJECT_KINDS.map((value) => ({
          value,
          label: t(KIND_LABELS[value]),
          text: t(`${KIND_LABELS[value]}Text`),
          note: t(value === 'extension' ? 'perHour' : 'price', { price: formatPrice(lang, PRICE_LIST[value]) }),
        }))}
      />

      {quote.kind === 'website' && aside.length > 0 && (
        <p className="notice" role="status">
          {t('setAside', { names: names(aside) })}{' '}
          <button type="button" className="link" onClick={() => setKind('app')}>
            {t('restore')}
          </button>
        </p>
      )}
      {chosenKind === 'website' && quote.kind === 'app' && (
        <p className="notice" role="status">
          {t('becameApp', {
            names: names(picked.filter((id) => !fitsWebsite(id))),
            price: formatPrice(lang, PRICE_LIST.app),
          })}
        </p>
      )}

      {quote.kind !== 'website' && <BackendChoice />}
      {quote.backend === 'build' && <BackendNotice quote={quote} />}
    </>
  )
}

function BackendChoice() {
  const { t } = useT()
  const backend = useStore((s) => s.backend)
  const setBackend = useStore((s) => s.setBackend)
  return (
    <Choice
      name="backend"
      legend={t('backend')}
      lead={t('backendLead')}
      value={backend}
      onChange={setBackend}
      options={BACKENDS.map((value) => ({
        value,
        label: t(BACKEND_LABELS[value]),
        text: t(`${BACKEND_LABELS[value]}Text`),
        note: value === 'build' ? t('experimental') : undefined,
      }))}
    />
  )
}
