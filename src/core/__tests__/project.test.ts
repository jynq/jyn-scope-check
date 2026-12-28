import { describe, expect, it } from 'vitest'
import { CATALOG } from '../catalog'
import { priceFrom } from '../estimate'
import { PRICE_LIST, quote, type Selection } from '../project'
import { recognize } from '../recognize'

const quoteFor = (brief: string, rest: Partial<Selection> = {}) =>
  quote({ features: recognize(brief).ids, kind: null, backend: 'ready', answers: {}, ...rest })
const from = (brief: string, rest?: Partial<Selection>) => priceFrom(quoteFor(brief, rest).total)
const SHOP = 'sklep z płatnościami'

describe('price list', () => {
  it('matches jyn.com.pl', () => {
    expect(PRICE_LIST).toEqual({ app: 8000, website: 3000, extension: 100 })
  })

  it('never goes below it, whatever single feature is picked', () => {
    for (const { id } of CATALOG.filter((f) => f.group)) {
      for (const kind of ['app', 'website', 'extension', null] as const) {
        const q = quote({ features: [id, 'base'], kind, backend: null, answers: {} })
        expect(priceFrom(q.total), `${id} ${kind}`).toBeGreaterThanOrEqual(PRICE_LIST[q.kind])
      }
    }
  })
})

describe('project kind', () => {
  it('is guessed from the features', () => {
    expect(quoteFor(SHOP).kind).toBe('app')
    expect(quoteFor('strona firmowa z blogiem').kind).toBe('website')
    expect(quoteFor('audyt WCAG').kind).toBe('extension')
  })

  it('does not price an app as a website', () => {
    expect(quoteFor(SHOP, { kind: 'website' }).kind).toBe('app')
  })

  it('prices a single service by the hour, without setup or groundwork', () => {
    const q = quoteFor('audyt WCAG', { backend: null })
    expect(q.lines.map((l) => l.id)).toEqual(['svc-a11y'])
    expect(q.backend).toBeNull()
    expect(q.raised).toBe(false)
  })
})

describe('backend', () => {
  it('costs nothing when it exists', () => {
    expect(quoteFor(SHOP).lines.map((l) => l.id)).not.toContain('backend')
    expect(from(SHOP)).toBe(8200)
  })

  it('is counted from the chosen features when it has to be built', () => {
    expect(from(SHOP, { backend: 'build' })).toBe(14_400)
    expect(from(`${SHOP} i logowaniem`, { backend: 'build' }) - from(`${SHOP} i logowaniem`)).toBe(7800)
  })

  it('flags features beyond a simple backend only when it is to be built', () => {
    expect(quoteFor(`${SHOP} i formularzem`, { backend: 'build' }).beyondSimpleBackend).toEqual(['payments'])
    expect(quoteFor(SHOP, { backend: 'later' }).beyondSimpleBackend).toEqual([])
    expect(quoteFor('ankieta', { backend: 'build' }).beyondSimpleBackend).toEqual([])
  })

  it('adds only test data and later integration when someone else builds it', () => {
    expect(from(SHOP, { backend: 'later' })).toBe(9800)
  })

  it('widens only the top of the range while undecided', () => {
    const undecided = quoteFor(SHOP, { backend: null }).total
    expect(undecided.min).toBe(quoteFor(SHOP).total.min)
    expect(undecided.max).toBe(quoteFor(SHOP, { backend: 'build' }).total.max)
  })

  it('does not matter for a website', () => {
    expect(quoteFor('strona firmowa z blogiem', { backend: 'build' }).backend).toBeNull()
  })
})
