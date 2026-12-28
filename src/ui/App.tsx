import { useEffect, useRef, useState } from 'react'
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
import { openedFromLink, syncHash } from './store'
import { useScope } from './useScope'
import { useT } from './useT'

export function App() {
  const { lang, t } = useT()
  const scope = useScope()
  const [step, setStep] = useState(openedFromLink ? STEPS.length - 1 : 0)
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

  const { title, key } = STEPS[current]
  return (
    <div className="app">
      {!embed && <Header />}
      <main>
        <Steps current={current} ready={ready} onSelect={go} />
        <section className="panel">
          <h1 ref={heading} tabIndex={-1}>
            {t(title)}
          </h1>
          {key === 'project' && <ProjectStep scope={scope} />}
          {key === 'features' && <FeaturesStep scope={scope} />}
          {key === 'questions' && <QuestionsStep scope={scope} />}
          {key === 'result' && <ResultStep scope={scope} />}
        </section>
      </main>
      <Dock scope={scope} step={current} ready={ready} onStep={go} />
    </div>
  )
}
