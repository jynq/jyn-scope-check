import { describe, expect, it } from 'vitest'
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
}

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
    const md = toMarkdown(scope, ['roles'], 'extension')
    expect(md).toContain('**24–32 godz.**, od 2400 zł netto')
    expect(md).toContain('- [ ] Macierz uprawnień')
    expect(md).toContain('Czy klient może tworzyć własne role? **Tak**')
    expect(md).not.toContain('Eksport')
  })
})

describe('contact link', () => {
  const read = (url: string) => new URLSearchParams(new URL(url).hash.slice(1))

  it('carries the scope and a link that brings it back', () => {
    const url = contactUrl(scope, ['roles'], 'extension', 'https://scope-check.jyn.com.pl/')
    expect(url).toMatch(/^https:\/\/jyn\.com\.pl\/#/)
    const message = read(url).get('message')!
    expect(message).toContain(scope.brief)
    expect(message).toContain('Rodzaj projektu: Rozbudowa istniejącego')
    expect(message).toContain('24–32 godz., od 2400 zł netto')
    expect(message).toContain('- Czy klient może tworzyć własne role? Tak')
    expect(fromHash(new URL(message.split(' ').at(-1)!).hash)).toEqual(scope)
  })

  it('picks the topic from the project type', () => {
    expect(read(contactUrl(scope, ['roles'], 'app', '')).get('topic')).toBe('app')
    expect(read(contactUrl({ ...scope, lang: 'en' }, ['landing'], 'website', '')).get('topic')).toBe('website')
  })
})
