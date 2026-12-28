import { describe, expect, it } from 'vitest'
import { CATALOG } from '../catalog'
import { priceFrom } from '../estimate'
import { estimateProject, PRICE_LIST, resolveKind, withProjectStart, type ProjectKind } from '../project'
import { recognize } from '../recognize'

function price(brief: string, chosen: ProjectKind | null = null, added: string[] = []) {
  const { ids } = recognize(brief, added)
  const kind = resolveKind(ids, chosen)
  return { kind, from: priceFrom(estimateProject(withProjectStart(ids, kind), {}, kind)) }
}

describe('project pricing', () => {
  it('matches the price list for the projects it names', () => {
    expect(PRICE_LIST).toEqual({ app: 8000, website: 3000, extension: 100 })
    expect(price('sklep z płatnościami')).toEqual({ kind: 'app', from: 8000 })
    expect(price('strona firmowa')).toEqual({ kind: 'website', from: 3000 })
    expect(price('sklep z płatnościami', 'extension')).toEqual({ kind: 'extension', from: 2600 })
  })

  it('never goes below the price list, whatever single feature is picked', () => {
    for (const { id } of CATALOG.filter((f) => f.group)) {
      const { kind, from } = price('', null, [id])
      expect(from, id).toBeGreaterThanOrEqual(PRICE_LIST[kind])
      expect(price('', 'app', [id]).from, id).toBeGreaterThanOrEqual(PRICE_LIST.app)
    }
  })

  it('does not price an app as a website', () => {
    expect(price('strona firmowa ze sklepem i płatnościami', 'website').kind).toBe('app')
  })
})
