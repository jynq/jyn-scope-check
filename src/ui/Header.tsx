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
      <button
        type="button"
        aria-label={t(theme === 'dark' ? 'toLight' : 'toDark')}
        onClick={(event) => toggle(event.currentTarget)}
      >
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          {theme === 'dark' ? (
            <>
              <circle cx="12" cy="12" r="4.5" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </>
          ) : (
            <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
          )}
        </svg>
      </button>
    </header>
  )
}
