import { expect, it } from 'vitest'
import { readEmbed } from './embed'

const search = (embed: string) => `?${new URLSearchParams({ embed, lang: 'en', theme: 'dark' })}`

it('reads the options only inside a frame on a known site', () => {
  const options = { lang: 'en', theme: 'dark' }
  expect(readEmbed(search('https://jyn.com.pl'), true)).toEqual({ parent: 'https://jyn.com.pl', ...options })
  expect(readEmbed(search('https://abc123.jyn-webpage.pages.dev'), true)).not.toBeNull()
  expect(readEmbed(search('https://jyn.com.pl'), false)).toBeNull()
  expect(readEmbed('', true)).toBeNull()
})

it('refuses unknown and look-alike sites', () => {
  for (const origin of ['*', 'https://jyn.com.pl.evil.com', 'https://evil-jyn.com.pl', 'http://jyn.com.pl']) {
    expect(readEmbed(search(origin), true), origin).toBeNull()
  }
})
