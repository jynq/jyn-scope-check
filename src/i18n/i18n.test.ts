import { expect, it } from 'vitest'
import { en } from './en'
import { pl, type MessageKey } from './pl'

it('has the same keys and placeholders in both languages', () => {
  expect(Object.keys(en).sort()).toEqual(Object.keys(pl).sort())
  const placeholders = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort()
  for (const key of Object.keys(pl) as MessageKey[]) expect(placeholders(en[key]), key).toEqual(placeholders(pl[key]))
})
