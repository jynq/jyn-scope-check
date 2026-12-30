import { useEffect, useState } from 'react'
import { revealTheme } from './revealTheme'
import { load, save } from './storage'

export type Theme = 'light' | 'dark'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    const query = matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e: MediaQueryListEvent) => {
      if (!load('theme')) setTheme(e.matches ? 'dark' : 'light')
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  const toggle = (origin: Element) => {
    const next = theme === 'dark' ? 'light' : 'dark'
    save('theme', next)
    revealTheme(origin, () => {
      document.documentElement.dataset.theme = next
      setTheme(next)
    })
  }
  return { theme, toggle }
}
