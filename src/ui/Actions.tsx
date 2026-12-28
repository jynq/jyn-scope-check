import { useEffect, useState } from 'react'
import { PRICE_LIST, type ProjectKind } from '../core/project'
import { formatPrice } from '../i18n'
import { contactUrl } from '../share/contact'
import { toHash } from '../share/link'
import { toMarkdown } from '../share/markdown'
import { useStore } from './store'
import { useT } from './useT'

export function Actions({ ids, kind }: { ids: string[]; kind: ProjectKind }) {
  const { lang, t } = useT()
  const scope = useStore()
  const [message, setMessage] = useState<'copied' | 'copyFailed' | null>(null)

  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(null), 2500)
    return () => clearTimeout(timer)
  }, [message])

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setMessage('copied')
    } catch {
      setMessage('copyFailed')
    }
  }
  const appUrl = `${location.origin}${location.pathname}`

  return (
    <div className="actions">
      <a className="primary" href={contactUrl(scope, ids, kind, appUrl)} target="_blank" rel="noopener">
        {t('contact')}
      </a>
      <button type="button" onClick={() => copy(toMarkdown(scope, ids, kind))}>
        {t('copy')}
      </button>
      <button type="button" onClick={() => copy(`${appUrl}${toHash(scope)}`)}>
        {t('copyLink')}
      </button>
      <p role="status">{message && t(message)}</p>
      <p className="muted">{t('contactHint')}</p>
      <p className="muted">
        {t('disclaimer', {
          app: formatPrice(lang, PRICE_LIST.app),
          website: formatPrice(lang, PRICE_LIST.website),
          rate: PRICE_LIST.extension,
        })}
      </p>
    </div>
  )
}
