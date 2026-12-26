import { useEffect, useState } from 'react'
import { HOURLY_RATE } from '../core/estimate'
import { contactUrl } from '../share/contact'
import { toHash } from '../share/link'
import { toMarkdown } from '../share/markdown'
import { useStore } from './store'
import { useT } from './useT'

export function Actions({ ids }: { ids: string[] }) {
  const { t } = useT()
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
      <a className="primary" href={contactUrl(scope, ids, appUrl)} target="_blank" rel="noopener">
        {t('contact')}
      </a>
      <button type="button" onClick={() => copy(toMarkdown(scope, ids))}>
        {t('copy')}
      </button>
      <button type="button" onClick={() => copy(`${appUrl}${toHash(scope)}`)}>
        {t('copyLink')}
      </button>
      <p role="status">{message && t(message)}</p>
      <p className="muted">{t('contactHint')}</p>
      <p className="muted">{t('disclaimer', { rate: HOURLY_RATE })}</p>
    </div>
  )
}
