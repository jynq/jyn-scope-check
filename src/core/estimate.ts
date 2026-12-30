import { feature } from './catalog'
import type { Answers, Range } from './types'

export const HOURLY_RATE = 100

/**
 * An open question raises only the top of the range. An answer that means more work
 * raises both ends, and one that simplifies the work raises neither.
 */
export function estimate(ids: readonly string[], answers: Answers): Range {
  const total = { min: 0, max: 0 }
  for (const { hours, questions } of ids.map(feature)) {
    total.min += hours.min
    total.max += hours.max
    for (const q of questions) {
      const answer = answers[q.id]
      if (answer === q.addsWhen) total.min += q.hours
      if (answer === q.addsWhen || !answer) total.max += q.hours
    }
  }
  return total
}

export const priceFrom = (range: Range) => range.min * HOURLY_RATE

export const openQuestions = (id: string, answers: Answers) =>
  feature(id).questions.filter((q) => !answers[q.id]).length
