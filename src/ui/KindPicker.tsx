import { PROJECT_KINDS, type ProjectKind } from '../core/project'
import { KIND_LABELS } from '../i18n'
import { useStore } from './store'
import { useT } from './useT'

export function KindPicker({ kind, websiteAllowed }: { kind: ProjectKind; websiteAllowed: boolean }) {
  const { t } = useT()
  const setKind = useStore((s) => s.setKind)

  return (
    <fieldset className="kinds">
      <legend>{t('kind')}</legend>
      {PROJECT_KINDS.map((value) => (
        <label key={value}>
          <input
            type="radio"
            name="kind"
            value={value}
            checked={kind === value}
            disabled={value === 'website' && !websiteAllowed}
            onChange={() => setKind(value)}
          />
          <span>{t(KIND_LABELS[value])}</span>
        </label>
      ))}
      {!websiteAllowed && <p className="muted">{t('websiteBlocked')}</p>}
    </fieldset>
  )
}
