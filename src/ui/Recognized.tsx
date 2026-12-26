import type { ReactNode } from 'react'
import { feature } from '../core/catalog'
import type { Recognition } from '../core/recognize'
import { useT } from './useT'

/** The visitor's own words, with the recognised ones marked, so the result is never a black box. */
export function Recognized({ brief, recognition }: { brief: string; recognition: Recognition }) {
  const { lang, t } = useT()
  const { marks, excluded, unknown } = recognition

  const parts: ReactNode[] = []
  let at = 0
  for (const { start, end, negated } of marks) {
    const Tag = negated ? 's' : 'mark'
    parts.push(brief.slice(at, start), <Tag key={start}>{brief.slice(start, end)}</Tag>)
    at = end
  }
  parts.push(brief.slice(at))

  return (
    <div className="recognized">
      <p className="quote">{parts}</p>
      {excluded.length > 0 && (
        <p>{t('excluded', { names: excluded.map((id) => feature(id).name[lang]).join(', ') })}</p>
      )}
      {unknown.length > 0 && <p>{t('unknown', { words: unknown.join(', ') })}</p>}
    </div>
  )
}
