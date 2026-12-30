export type Lang = 'pl' | 'en'
export type Text = Record<Lang, string>
export type Answer = 'yes' | 'no'
export type Answers = Readonly<Record<string, Answer | undefined>>
export type Range = { min: number; max: number }

export type Question = {
  id: string
  text: Text
  hint: Text
  addsWhen: Answer
  hours: number
}

export type Group = 'data' | 'people' | 'sales' | 'contact' | 'content' | 'tech' | 'services'

export type Feature = {
  id: string
  group?: Group
  name: Text
  pattern: RegExp | null
  needs?: string
  hours: Range
  backend?: Range
  screens: Text[]
  edgeCases: Text[]
  questions: Question[]
}
