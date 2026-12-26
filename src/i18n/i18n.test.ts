import { expect, it } from 'vitest'
import { questionCount } from '.'
import { en } from './en'
import { pl, type MessageKey } from './pl'

it('has the same keys and placeholders in both languages', () => {
  expect(Object.keys(en).sort()).toEqual(Object.keys(pl).sort())
  const placeholders = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort()
  for (const key of Object.keys(pl) as MessageKey[]) expect(placeholders(en[key]), key).toEqual(placeholders(pl[key]))
})

it('uses the right plural form', () => {
  expect([1, 2, 5].map((n) => questionCount('pl', n))).toEqual(['1 pytanie', '2 pytania', '5 pytań'])
  expect([1, 2].map((n) => questionCount('en', n))).toEqual(['1 question', '2 questions'])
})
