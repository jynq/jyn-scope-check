export type Lang = 'pl' | 'en'
export type Text = Record<Lang, string>
export type Answer = 'yes' | 'no'
export type Answers = Readonly<Record<string, Answer | undefined>>
export type Range = { min: number; max: number }

export type Question = {
  id: string
  text: Text
  hint: Text
  /** The answer that means more work. */
  addsWhen: Answer
  /** Extra hours when the answer is `addsWhen`. */
  hours: number
}

export type Group = 'data' | 'people' | 'sales' | 'contact' | 'content' | 'tech' | 'services'

export type Feature = {
  id: string
  /** Where the picker shows it. Missing = not offered, because it is always included. */
  group?: Group
  name: Text
  /** Matched against folded text: lower case, no diacritics. Null = added to every scope. */
  pattern: RegExp | null
  /** A feature this one cannot exist without. */
  needs?: string
  hours: Range
  /** Backend work for this feature, counted only when the backend is part of the project. */
  backend?: Range
  screens: Text[]
  edgeCases: Text[]
  questions: Question[]
}
