import { CATALOG, GROUPS } from '../core/catalog'
import type { MessageKey } from '../i18n/pl'
import { useStore } from './store'
import { useT } from './useT'

const TITLES: Record<(typeof GROUPS)[number], MessageKey> = {
  data: 'data',
  people: 'people',
  sales: 'sales',
  contact: 'contactGroup',
  content: 'content',
  tech: 'tech',
}

/** `inScope` holds the ids that count towards the total, whether typed or picked. */
export function Picker({ inScope }: { inScope: readonly string[] }) {
  const { lang, t } = useT()
  const pick = useStore((s) => s.pick)

  return (
    <details className="picker" open={matchMedia('(min-width: 900px)').matches}>
      <summary>{t('picker')}</summary>
      {GROUPS.map((group) => (
        <div key={group} role="group" aria-label={t(TITLES[group])}>
          <p className="muted">{t(TITLES[group])}</p>
          {CATALOG.filter((f) => f.group === group).map(({ id, name }) => (
            <button
              key={id}
              type="button"
              aria-pressed={inScope.includes(id)}
              onClick={() => pick(id, inScope.includes(id))}
            >
              {name[lang]}
            </button>
          ))}
        </div>
      ))}
    </details>
  )
}
