import { feature } from '../core/catalog'
import type { Quote } from '../core/project'
import { useT } from './useT'

export function BackendNotice({ quote: { backend, beyondSimpleBackend } }: { quote: Quote }) {
  const { lang, t } = useT()
  if (backend === null || backend === 'ready') return null
  if (backend !== 'build') return <p className="notice">{t('backendNotIncluded')}</p>

  return (
    <div className="notice">
      <p>{t('backendExperimental')}</p>
      {beyondSimpleBackend.length > 0 && (
        <p>{t('backendTooBig', { names: beyondSimpleBackend.map((id) => feature(id).name[lang]).join(', ') })}</p>
      )}
    </div>
  )
}
