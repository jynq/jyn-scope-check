import { useStore } from './store'
import { useT } from './useT'
import { useTheme } from './useTheme'

export function Header() {
  const { lang, t } = useT()
  const setLang = useStore((s) => s.setLang)
  const { theme, toggle } = useTheme()
  const other = lang === 'pl' ? 'en' : 'pl'

  return (
    <header className="header">
      <p className="logo">
        <a href="https://jyn.com.pl/" aria-label={t('home')}>
          <span>&lt;</span>JYN<span>/&gt;</span>
        </a>{' '}
        ScopeCheck
      </p>
      <button type="button" lang={other} aria-label={t('toOtherLang')} onClick={() => setLang(other)}>
        {other.toUpperCase()}
      </button>
      <button type="button" aria-label={t(theme === 'dark' ? 'toLight' : 'toDark')} onClick={toggle}>
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
        </svg>
      </button>
    </header>
  )
}
