import { describe, expect, it } from 'vitest'
import { quote } from '../core/project'
import { contactUrl } from './contact'
import { fromHash, MAX_BRIEF, toHash, type Scope } from './link'
import { toMarkdown } from './markdown'

const scope: Scope = {
  lang: 'pl',
  brief: 'panel ról & „eksport” #1 100%',
  answers: { 'roles.custom': 'yes', 'roles.api': 'no' },
  off: ['export'],
  added: ['map'],
  kind: 'extension',
  backend: 'build',
}
const roles = quote({ ...scope, features: ['roles', 'base'] })

describe('link', () => {
  it('brings the same scope back', () => {
    expect(fromHash(toHash(scope))).toEqual(scope)
  })

  it('ignores foreign and broken hashes', () => {
    expect(fromHash('')).toBeNull()
    expect(fromHash('#kontakt')).toBeNull()
    expect(fromHash('#brief=x&yes=nope~roles.custom&off=nope~base&add=new-app&kind=free&lang=de')).toEqual({
      lang: 'pl',
      brief: 'x',
      answers: { 'roles.custom': 'yes' },
      off: [],
      added: [],
      kind: null,
      backend: null,
    })
  })

  it('keeps a scope picked by hand, without any text', () => {
    const picked = { ...scope, brief: '', off: [] }
    expect(fromHash(toHash(picked))).toEqual(picked)
  })

  it('cuts an oversized brief', () => {
    expect(fromHash(`#brief=${'a'.repeat(5000)}`)?.brief).toHaveLength(MAX_BRIEF)
  })
})

describe('markdown', () => {
  it('lists the included features with answers and price', () => {
    const md = toMarkdown(scope, roles)
    expect(md).toMatch(/\*\*108–164 godz\.\*\*, od 10\s800 zł netto/)
    expect(md).toContain('- [ ] Macierz uprawnień')
    expect(md).toContain('Czy Twoi klienci mają sami tworzyć nowe role? **Tak**')
    expect(md).not.toContain('Eksport')
  })
})

describe('contact link', () => {
  const read = (url: string) => new URLSearchParams(new URL(url).hash.slice(1))

  it('carries the scope and a link that brings it back', () => {
    const url = contactUrl(scope, roles, 'https://scope-check.jyn.com.pl/')
    expect(url).toMatch(/^https:\/\/jyn\.com\.pl\/#/)
    const message = read(url).get('message')!
    expect(message).toContain(scope.brief)
    expect(message).toContain('Rodzaj projektu: Istniejący projekt')
    expect(message).toContain('Kto zrobi backend? Potrzebuję prostego backendu (Usługa eksperymentalna)')
    expect(message).toMatch(/108–164 godz\., od 10\s800 zł netto/)
    expect(message).toContain('- Czy Twoi klienci mają sami tworzyć nowe role? Tak')
    expect(fromHash(new URL(message.split(' ').at(-1)!).hash)).toEqual(scope)
  })

  it('picks the topic from the project type', () => {
    const website = quote({ features: ['landing', 'base'], kind: null, backend: null, answers: {} })
    expect(read(contactUrl(scope, roles, '')).get('topic')).toBe('app')
    expect(read(contactUrl({ ...scope, lang: 'en' }, website, '')).get('topic')).toBe('website')
  })
})
