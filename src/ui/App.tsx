import { useEffect, useRef, useState } from 'react'
import { version } from '../../package.json'
import { isPickable } from '../core/project'
import { embed, startEmbed } from '../embed'
import { Dock } from './Dock'
import { Header } from './Header'
import { FeaturesStep } from './steps/FeaturesStep'
import { ProjectStep } from './steps/ProjectStep'
import { QuestionsStep } from './steps/QuestionsStep'
import { ResultStep } from './steps/ResultStep'
import { STEPS } from './stepList'
import { Steps } from './Steps'
import { isTouched, openedFromLink, syncHash, useStore } from './store'
import { useScope } from './useScope'
import { useT } from './useT'

const YEAR = new Date().getFullYear()

export function App() {
  const { lang, t } = useT()
  const scope = useScope()
  const [step, setStep] = useState(openedFromLink ? STEPS.length - 1 : 0)
  const touched = useStore(isTouched)
  const [cleared, setCleared] = useState<{ step: number; undo: () => void } | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const ready = scope.features.some(isPickable)
  const current = ready ? step : Math.min(step, 1)

  useEffect(syncHash, [])
  useEffect(startEmbed, [])
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const go = (next: number) => {
    setStep(next)
    scrollTo({ top: 0 })
    requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }))
  }

  const startOver = () => {
    const { lang: _, ...before } = useStore.getState()
    setCleared({ step: current, undo: () => useStore.setState(before) })
    before.clear()
    go(0)
  }

  const undo = () => {
    if (!cleared) return
    cleared.undo()
    setCleared(null)
    go(cleared.step)
  }

  const { title, key } = STEPS[current]
  return (
    <div className="app">
      {!embed && <Header />}
      <main>
        <Steps current={current} ready={ready} onSelect={go} />
        <section className="panel">
          <div className="panel-head">
            <h1 ref={heading} tabIndex={-1}>
              {t(title)}
            </h1>
            {touched && (
              <button type="button" className="link" onClick={startOver}>
                {t('startOver')}
              </button>
            )}
          </div>
          {cleared && !touched && (
            <p className="notice" role="status">
              {t('cleared')}{' '}
              <button type="button" className="link" onClick={undo}>
                {t('undo')}
              </button>
            </p>
          )}
          {key === 'project' && <ProjectStep scope={scope} />}
          {key === 'features' && <FeaturesStep scope={scope} />}
          {key === 'questions' && <QuestionsStep scope={scope} />}
          {key === 'result' && <ResultStep scope={scope} />}
        </section>
      </main>
      {!embed && (
        <footer className="rights">
          © {YEAR} Łukasz Filip Jyn. {t('rights')} v{version}
        </footer>
      )}
      <Dock scope={scope} step={current} ready={ready} onStep={go} />
    </div>
  )
}
