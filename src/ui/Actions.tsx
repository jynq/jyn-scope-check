import { useEffect, useState } from 'react'
import type { Quote } from '../core/project'
import { embed, tellParent } from '../embed'
import { contactUrl, toEnquiry } from '../share/contact'
import { toHash } from '../share/link'
import { toMarkdown } from '../share/markdown'
import { useStore } from './store'
import { useT } from './useT'

const APP_URL: string = import.meta.env.VITE_APP_URL ?? `${location.origin}${location.pathname}`

export function Actions({ quote }: { quote: Quote }) {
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

  return (
    <div className="actions">
      {embed ? (
        <button
          type="button"
          className="button primary"
          onClick={() => tellParent({ type: 'scope-check:submit', ...toEnquiry(scope, quote, APP_URL) })}
        >
          {t('contact')}
        </button>
      ) : (
        <a className="button primary" href={contactUrl(scope, quote, APP_URL)} target="_blank" rel="noopener">
          {t('contact')}
        </a>
      )}
      <button type="button" className="button" onClick={() => copy(toMarkdown(scope, quote))}>
        {t('copy')}
      </button>
      <button type="button" className="button" onClick={() => copy(`${APP_URL}${toHash(scope)}`)}>
        {t('copyLink')}
      </button>
      <p role="status">{message && t(message)}</p>
      <p className="muted">{t('contactHint')}</p>
      <p className="muted">{t('disclaimer')}</p>
    </div>
  )
}
