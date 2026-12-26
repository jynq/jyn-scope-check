import { useEffect, useState } from 'react'
import { HOURLY_RATE } from '../core/estimate'
import { toHash } from '../share/link'
import { toMarkdown } from '../share/markdown'
import { useStore } from './store'
import { useT } from './useT'

const CONTACT = { pl: 'https://jyn.com.pl/#kontakt', en: 'https://jyn.com.pl/en/#contact' }

export function Actions({ ids }: { ids: string[] }) {
  const { lang, t } = useT()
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
  const link = () => `${location.origin}${location.pathname}${toHash(useStore.getState())}`
  const markdown = () => toMarkdown(useStore.getState(), ids)

  return (
    <div className="actions">
      <a
        className="primary"
        href={CONTACT[lang]}
        target="_blank"
        rel="noopener"
        onClick={() => copy(`${markdown()}\n\n${link()}`)}
      >
        {t('contact')}
      </a>
      <button type="button" onClick={() => copy(markdown())}>
        {t('copy')}
      </button>
      <button type="button" onClick={() => copy(link())}>
        {t('copyLink')}
      </button>
      <p role="status">{message && t(message)}</p>
      <p className="muted">{t('contactHint')}</p>
      <p className="muted">{t('disclaimer', { rate: HOURLY_RATE })}</p>
    </div>
  )
}
