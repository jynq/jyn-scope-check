import { useEffect, useState } from 'react'
import { load, save } from './storage'

export type Theme = 'light' | 'dark'

/** The inline script in index.html sets the first theme. This hook reads it and switches it. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  // Follow the system until the visitor picks a theme.
  useEffect(() => {
    const query = matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e: MediaQueryListEvent) => {
      if (!load('theme')) setTheme(e.matches ? 'dark' : 'light')
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    save('theme', next)
    setTheme(next)
  }
  return { theme, toggle }
}
