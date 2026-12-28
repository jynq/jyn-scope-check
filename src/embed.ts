import type { Lang } from './core/types'

const ALLOWED_PARENTS = [
  /^https:\/\/(www\.)?jyn\.com\.pl$/,
  /^https:\/\/([\w-]+\.)?jyn-webpage\.pages\.dev$/,
  /^http:\/\/localhost:\d+$/,
]

export type EmbedOptions = { parent: string; lang: Lang; theme: 'light' | 'dark' }

export function readEmbed(search: string, framed: boolean): EmbedOptions | null {
  const params = new URLSearchParams(search)
  const parent = params.get('embed')
  if (!framed || !parent || !ALLOWED_PARENTS.some((origin) => origin.test(parent))) return null
  return {
    parent,
    lang: params.get('lang') === 'en' ? 'en' : 'pl',
    theme: params.get('theme') === 'dark' ? 'dark' : 'light',
  }
}

export const embed = readEmbed(location.search, window.parent !== window)

type EmbedMessage =
  | { type: 'scope-check:ready' }
  | { type: 'scope-check:close' }
  | { type: 'scope-check:submit'; message: string; topic: string }

export function tellParent(message: EmbedMessage) {
  if (embed) window.parent.postMessage(message, embed.parent)
}

export function startEmbed(): () => void {
  if (!embed) return () => {}
  const { parent, theme } = embed
  const setTheme = (next: string) => (document.documentElement.dataset.theme = next)
  setTheme(theme)
  document.documentElement.dataset.embed = ''

  const onMessage = ({ origin, data }: MessageEvent) => {
    if (origin !== parent || data?.type !== 'scope-check:theme') return
    if (data.theme === 'light' || data.theme === 'dark') setTheme(data.theme)
  }
  const onKeyDown = ({ key }: KeyboardEvent) => {
    if (key === 'Escape' && !document.querySelector('[popover]:popover-open')) tellParent({ type: 'scope-check:close' })
  }
  addEventListener('message', onMessage)
  addEventListener('keydown', onKeyDown)
  tellParent({ type: 'scope-check:ready' })
  return () => {
    removeEventListener('message', onMessage)
    removeEventListener('keydown', onKeyDown)
  }
}
