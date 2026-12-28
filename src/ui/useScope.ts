import { useMemo } from 'react'
import { quote } from '../core/project'
import { recognize } from '../core/recognize'
import { useStore } from './store'

export function useScope() {
  const brief = useStore((s) => s.brief)
  const added = useStore((s) => s.added)
  const off = useStore((s) => s.off)
  const kind = useStore((s) => s.kind)
  const backend = useStore((s) => s.backend)
  const answers = useStore((s) => s.answers)

  return useMemo(() => {
    const recognition = recognize(brief, added)
    const features = recognition.ids.filter((id) => !off.includes(id))
    return { recognition, features, quote: quote({ features, kind, backend, answers }) }
  }, [brief, added, off, kind, backend, answers])
}

export type ScopeView = ReturnType<typeof useScope>
