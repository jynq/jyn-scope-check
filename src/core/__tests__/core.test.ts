import { describe, expect, it } from 'vitest'
import { CATALOG } from '../catalog'
import { estimate, openQuestions, priceFrom } from '../estimate'
import { recognize } from '../recognize'
import { fold } from '../text'

const ids = (brief: string) => recognize(brief).ids

describe('catalog', () => {
  it('has unique ids and every text in both languages', () => {
    const all = CATALOG.flatMap((f) => [f.id, ...f.questions.map((q) => q.id)])
    expect(new Set(all).size).toBe(all.length)
    const texts = CATALOG.flatMap((f) => [f.name, ...f.screens, ...f.edgeCases, ...f.questions.map((q) => q.text)])
    for (const text of texts) {
      expect(text.pl.trim()).not.toBe('')
      expect(text.en.trim()).not.toBe('')
    }
  })

  it('has sensible hours and only existing dependencies', () => {
    for (const f of CATALOG) {
      expect(f.hours.min).toBeGreaterThan(0)
      expect(f.hours.max).toBeGreaterThanOrEqual(f.hours.min)
      if (f.needs) expect(CATALOG.some((x) => x.id === f.needs)).toBe(true)
    }
  })
})

describe('fold', () => {
  it('drops diacritics and keeps the length, also with emoji', () => {
    expect(fold('Zażółć GĘŚLĄ')).toBe('zazolc gesla')
    expect(fold('🎉 ról İ')).toHaveLength('🎉 ról İ'.length)
  })
})

describe('recognize', () => {
  it('adds a list when something needs it and says why', () => {
    const r = recognize('eksport CSV')
    expect(r.ids).toEqual(['table', 'export', 'base'])
    expect(r.addedFor).toEqual({ table: ['export'] })
  })

  it('returns nothing for a vague or empty brief', () => {
    expect(ids('chcę nowoczesną stronę')).toEqual([])
    expect(ids('')).toEqual([])
  })

  it('respects negation', () => {
    expect(recognize('sklep bez logowania').excluded).toEqual(['login'])
    expect(ids('sklep bez logowania z płatnościami')).toContain('payments')
    expect(ids('bez logowania i płatności, sam formularz')).toEqual(['form', 'base'])
    expect(ids('nie tylko formularz')).toContain('form')
    expect(ids("we don't need login")).toEqual([])
  })

  it('lets a hand-picked feature win over a negation', () => {
    const r = recognize('sklep bez logowania', ['login'])
    expect(r.ids).toContain('login')
    expect(r.excluded).toEqual([])
  })

  it('does not say a list was left out when filtering brought it back', () => {
    const r = recognize('bez panelu, ale z filtrowaniem')
    expect(r.ids).toContain('table')
    expect(r.excluded).toEqual([])
  })

  it('marks the right words in the original text', () => {
    const brief = '🎉 Panel RÓL'
    expect(recognize(brief).marks.map((m) => brief.slice(m.start, m.end))).toEqual(['Panel', 'RÓL'])
  })

  it('reports the words it does not know, in their original form', () => {
    expect(recognize('formularz z Podpisem elektronicznym').unknown).toEqual(['Podpisem', 'elektronicznym'])
  })
})

describe('estimate', () => {
  // roles: 10-18 h, plus up to 10 h (custom roles) and 4 h (API)
  it('widens only the top while questions are open', () => {
    expect(estimate(['roles'], {})).toEqual({ min: 10, max: 32 })
    expect(openQuestions('roles', {})).toBe(2)
  })

  it('raises the bottom for an answer that means more work', () => {
    expect(estimate(['roles'], { 'roles.custom': 'yes' })).toEqual({ min: 20, max: 32 })
  })

  it('lowers the top for an answer that simplifies the work', () => {
    expect(estimate(['roles'], { 'roles.custom': 'no', 'roles.api': 'yes' })).toEqual({ min: 10, max: 18 })
  })

  it('prices the bottom of the range at 100 PLN an hour', () => {
    expect(priceFrom(estimate(ids('panel ról z eksportem CSV i filtrowaniem'), {}))).toBe(2900)
  })
})
