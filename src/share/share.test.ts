import { describe, expect, it } from 'vitest'
import { fromHash, MAX_BRIEF, toHash, type Scope } from './link'
import { toMarkdown } from './markdown'

const scope: Scope = {
  lang: 'pl',
  brief: 'panel ról & „eksport” #1 100%',
  answers: { 'roles.custom': 'yes', 'roles.api': 'no' },
  off: ['export'],
}

describe('link', () => {
  it('brings the same scope back', () => {
    expect(fromHash(toHash(scope))).toEqual(scope)
  })

  it('ignores foreign and broken hashes', () => {
    expect(fromHash('')).toBeNull()
    expect(fromHash('#kontakt')).toBeNull()
    expect(fromHash('#brief=x&yes=nope~roles.custom&off=nope&lang=de')).toEqual({
      lang: 'pl',
      brief: 'x',
      answers: { 'roles.custom': 'yes' },
      off: [],
    })
  })

  it('cuts an oversized brief', () => {
    expect(fromHash(`#brief=${'a'.repeat(5000)}`)?.brief).toHaveLength(MAX_BRIEF)
  })
})

describe('markdown', () => {
  it('lists the included features with answers and price', () => {
    const md = toMarkdown(scope, ['roles'])
    expect(md).toContain('**24–32 godz.**, od 2400 zł netto')
    expect(md).toContain('- [ ] Macierz uprawnień')
    expect(md).toContain('Czy klient może tworzyć własne role? **Tak**')
    expect(md).not.toContain('Eksport')
  })
})
