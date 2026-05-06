import { useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { useDialKit } from 'dialkit'
import ResultsScreen, { type ResultsStep } from './components/ResultsScreen'
import TopicIntroductionScreen, { type Step as TopicStep } from './components/TopicIntroductionScreen'

type Screen = 'results' | 'topic'

export default function App() {
  const [screen, setScreen]                 = useState<Screen>('results')
  const [resultsStep, setResultsStep]       = useState<ResultsStep>('start')
  const [topicStep, setTopicStep]           = useState<TopicStep>('based-on')
  const [stepKey, setStepKey]               = useState(0)

  function jumpToResults(step: ResultsStep) {
    setResultsStep(step)
    setStepKey(k => k + 1)
    setScreen('results')
  }
  function jumpToTopic(step: TopicStep) {
    setTopicStep(step)
    setStepKey(k => k + 1)
    setScreen('topic')
  }

  useDialKit('Screens', {
    'Blind Spots': {
      '1 — Start':    { type: 'action' },
      '2 — Partial':  { type: 'action' },
      '3 — Full':     { type: 'action' },
    },
    'Goal selection': {
      '1 — Goal intro':   { type: 'action' },
      '2 — Hand picked':  { type: 'action' },
      '3 — Select goals': { type: 'action' },
    },
  }, {
    onAction: (path) => {
      // Match on the leaf name so we don't depend on DialKit's path separator.
      if (path.endsWith('Start'))        jumpToResults('start')
      else if (path.endsWith('Partial')) jumpToResults('partial')
      else if (path.endsWith('Full'))    jumpToResults('full')
      else if (path.endsWith('Goal intro'))    jumpToTopic('based-on')
      else if (path.endsWith('Hand picked'))   jumpToTopic('hand-picked')
      else if (path.endsWith('Select goals'))  jumpToTopic('select')
    },
  })

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div
        className="relative overflow-hidden bg-white"
        style={{ width: 393, height: 852, borderRadius: 44, boxShadow: '0 24px 80px rgba(0,0,0,0.15)' }}
      >
        <LayoutGroup>
          <AnimatePresence mode="popLayout">
            <motion.div
              key={screen + ':' + stepKey}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              {screen === 'results' && (
                <ResultsScreen
                  initialStep={resultsStep}
                  onBack={() => {}}
                  onClose={() => {}}
                  onNext={() => jumpToTopic('based-on')}
                />
              )}
              {screen === 'topic' && (
                <TopicIntroductionScreen
                  initialStep={topicStep}
                  onBack={() => jumpToResults('start')}
                  onClose={() => {}}
                  onNext={() => jumpToResults('start')}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </LayoutGroup>
      </div>
    </div>
  )
}
