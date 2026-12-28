import type { MessageKey } from '../i18n/pl'

type Step = { key: 'project' | 'features' | 'questions' | 'result'; label: MessageKey; title: MessageKey }

export const STEPS: readonly Step[] = [
  { key: 'project', label: 'stepProject', title: 'projectTitle' },
  { key: 'features', label: 'stepFeatures', title: 'featuresTitle' },
  { key: 'questions', label: 'stepQuestions', title: 'questionsTitle' },
  { key: 'result', label: 'stepResult', title: 'stepResult' },
]
