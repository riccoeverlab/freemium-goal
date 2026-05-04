import { useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import TopicIntroductionScreen, { type Step } from './components/TopicIntroductionScreen'

export default function App() {
  const [initialStep, setInitialStep] = useState<Step>('based-on')
  const [stepKey, setStepKey] = useState(0)

  function jumpTo(step: Step) {
    setInitialStep(step)
    setStepKey(k => k + 1)
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div
        className="relative overflow-hidden bg-white"
        style={{ width: 393, height: 852, borderRadius: 44, boxShadow: '0 24px 80px rgba(0,0,0,0.15)' }}
      >
        <LayoutGroup>
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={stepKey}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <TopicIntroductionScreen
                initialStep={initialStep}
                onBack={() => {}}
                onClose={() => {}}
                onNext={() => jumpTo('based-on')}
              />
            </motion.div>
          </AnimatePresence>
        </LayoutGroup>
      </div>
    </div>
  )
}
