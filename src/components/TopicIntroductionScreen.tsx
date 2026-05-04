import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ModalHeader from './shared/ModalHeader'

import imgEnergy from '../assets/goals/energy.png'
import imgSleep  from '../assets/goals/sleep.png'
import imgFocus  from '../assets/goals/focus.png'
import imgStress from '../assets/goals/stress.png'

const GOALS: Array<{
  id: string; src: string; title: string; subtitle: string
  top?: number; left?: number; reason?: string
}> = [
  // Featured goals — float in step 2, share layoutId with their list slot
  { id: 'goal-energy',   src: imgEnergy, title: 'More energy',      subtitle: 'Feel less fatigued through the day',   top: 200, left: 100, reason: 'Because you’ve been tired' },
  { id: 'goal-sleep',    src: imgSleep,  title: 'Better sleep',     subtitle: 'Improve sleep quality and recovery',   top: 320, left: 240 },
  { id: 'goal-focus',    src: imgFocus,  title: 'Sharper focus',    subtitle: 'Stay clear and productive longer',     top: 440, left: 60  },
  { id: 'goal-stress',   src: imgStress, title: 'Stress reduction', subtitle: 'Manage stress and feel more balanced', top: 540, left: 200 },
  // Extra goals — only render in the list (scroll to reveal)
  { id: 'goal-weight',   src: imgEnergy, title: 'Healthy weight',   subtitle: 'Reach and maintain a balanced weight' },
  { id: 'goal-strength', src: imgFocus,  title: 'Build strength',   subtitle: 'Feel stronger in your daily life' },
  { id: 'goal-move',     src: imgStress, title: 'Move more',        subtitle: 'Add more activity into your week' },
  { id: 'goal-nutrition',src: imgSleep,  title: 'Eat better',       subtitle: 'Make more nourishing food choices' },
  { id: 'goal-alcohol',  src: imgFocus,  title: 'Cut back on alcohol', subtitle: 'Drink less and feel the difference' },
  { id: 'goal-mindful',  src: imgEnergy, title: 'Be more mindful',  subtitle: 'Build small daily moments of calm' },
]

const words1 = ['Thanks', 'for', 'sharing', 'all', 'that,', 'Anshul']
const words2 = ['We’ve', 'put', 'together', 'a', 'few', 'suggestions', 'just', 'for', 'you']

const FLOAT = [
  { yAmp: 22, xAmp:  14, rot:  3.5, durationScale: 1.00, delay: 0.0  },
  { yAmp: 16, xAmp: -18, rot: -2.5, durationScale: 1.25, delay: 0.35 },
  { yAmp: 26, xAmp:  10, rot:  4.0, durationScale: 0.92, delay: 0.15 },
  { yAmp: 18, xAmp: -12, rot: -3.0, durationScale: 1.10, delay: 0.5  },
]

const LIFT_DELAY    = words2.length * 0.08 * 0.35   // ≈ 0.196s
const LIFT_DURATION = 0.7
const AUTO_ADVANCE  = 1900   // based-on → hand-picked
const AUTO_SELECT   = 3400   // hand-picked → select (let them float more)
const REORG_DURATION  = 2.6   // slow, settling migration to list slots
const REVEAL_BG_DELAY = 1.55  // card backgrounds fade in
const REVEAL_TEXT_DELAY = 1.7  // text + AI label fade in (a touch earlier)
const BUTTON_READY  = 2900   // select → button active (after reveals)
const MAX_GOALS     = 3

// Shared title animation tokens
// Entry uses ease-in-out + longer duration: opacity rises gradually past the "becomes legible"
// threshold instead of front-loading the change like an ease-out would.
const TITLE_WORD_DURATION = 1.2
const TITLE_WORD_STAGGER  = 0.07
const TITLE_INTRO_DELAY   = 0.55
const TITLE_EXIT_STAGGER  = 0.045
const TITLE_EXIT_WORD_DURATION = 0.55
const TITLE_EXIT_EASE:  [number, number, number, number] = [0.22, 1, 0.36, 1]   // ease-out, looks great on exit
const TITLE_ENTRY_EASE: [number, number, number, number] = [0.45, 0, 0.55, 1]   // easeInOutCubic — smooth at both ends
const TITLE_EASE = TITLE_EXIT_EASE

export type Step = 'based-on' | 'hand-picked' | 'select'
type Props = { onBack?: () => void; onClose?: () => void; onNext?: () => void; initialStep?: Step }

export default function TopicIntroductionScreen({ onBack, onClose, onNext, initialStep = 'based-on' }: Props) {
  const [step, setStep]           = useState<Step>(initialStep)
  const [buttonReady, setButtonReady] = useState(initialStep === 'select')
  const [selected, setSelected]   = useState<Set<string>>(new Set())

  useEffect(() => {
    setStep(initialStep)
    setButtonReady(false)
    setSelected(new Set())
    if (initialStep === 'based-on') {
      const t = setTimeout(() => setStep('hand-picked'), AUTO_ADVANCE)
      return () => clearTimeout(t)
    }
  }, [initialStep])

  useEffect(() => {
    if (step === 'hand-picked') {
      const t = setTimeout(() => setStep('select'), AUTO_SELECT)
      return () => clearTimeout(t)
    }
    if (step === 'select') {
      const t = setTimeout(() => setButtonReady(true), BUTTON_READY)
      return () => clearTimeout(t)
    }
  }, [step])

  function toggle(id: string) {
    setSelected(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else if (next.size < MAX_GOALS) next.add(id)
      return next
    })
  }

  const hasSelection  = selected.size > 0
  const atMax         = selected.size >= MAX_GOALS
  const buttonActive  = step === 'select' && buttonReady && hasSelection

  return (
    <div className="flex flex-col w-full h-full bg-white">
      <ModalHeader onBack={onBack} onClose={onClose} progress={{ total: 6, current: 1 }} />

      <div className="flex-1 relative overflow-hidden">

        {/* ── Text / select content ─────────────────────────── */}
        <AnimatePresence mode="sync">

          {step === 'based-on' && (
            <motion.div
              key="based-on"
              className="absolute inset-x-0 top-12 flex justify-center px-4 pointer-events-none"
            >
              <h1 className="text-[32px] font-medium leading-[32px] tracking-[-0.01em] text-black text-center max-w-[300px]">
                {words1.map((word, i) => (
                  <motion.span
                    key={i}
                    className="inline-block mr-[0.22em]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: TITLE_EXIT_WORD_DURATION, delay: i * TITLE_EXIT_STAGGER, ease: TITLE_EXIT_EASE } }}
                    transition={{ duration: TITLE_WORD_DURATION, delay: i * TITLE_WORD_STAGGER, ease: TITLE_ENTRY_EASE }}
                  >{word}</motion.span>
                ))}
              </h1>
            </motion.div>
          )}

          {step === 'hand-picked' && (
            <motion.div
              key="hand-picked-text"
              className="absolute inset-x-0 top-12 flex justify-center px-4 pointer-events-none"
            >
              <h1 className="text-[32px] font-medium leading-[32px] tracking-[-0.01em] text-black text-center max-w-[300px]">
                {words2.map((word, i) => (
                  <motion.span
                    key={i}
                    className="inline-block mr-[0.22em]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: TITLE_EXIT_WORD_DURATION, delay: i * TITLE_EXIT_STAGGER, ease: TITLE_EXIT_EASE } }}
                    transition={{ duration: TITLE_WORD_DURATION, delay: TITLE_INTRO_DELAY + i * TITLE_WORD_STAGGER, ease: TITLE_ENTRY_EASE }}
                  >{word}</motion.span>
                ))}
              </h1>
            </motion.div>
          )}

          {step === 'select' && (
            <motion.div
              key="select"
              className="absolute inset-0 overflow-y-auto no-scrollbar"
            >
              <div className="px-4 pb-4 pt-3">
                <h1 className="text-[32px] font-medium leading-[32px] tracking-[-0.01em] text-black">
                  {'What would you like to work on?'.split(' ').map((word, i) => (
                    <motion.span
                      key={i}
                      className="inline-block mr-[0.22em]"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: TITLE_WORD_DURATION, delay: TITLE_INTRO_DELAY + i * TITLE_WORD_STAGGER, ease: TITLE_ENTRY_EASE }}
                    >{word}</motion.span>
                  ))}
                </h1>
                <motion.p
                  className="mt-3 text-[16px] leading-[20px] text-black/45"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.9, delay: 1.7, ease: TITLE_ENTRY_EASE }}
                >Pick up to {MAX_GOALS} goals</motion.p>
              </div>

              <div className="px-4 flex flex-col gap-3 pb-4">
                {GOALS.map(({ id, title, subtitle, src, reason }, i) => {
                  const isSelected = selected.has(id)
                  return (
                    <motion.button
                      key={id}
                      onClick={() => toggle(id)}
                      animate={{ opacity: atMax && !isSelected ? 0.4 : 1 }}
                      transition={{ duration: 0.2 }}
                      className="w-full text-left relative"
                      style={{ minHeight: 112 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      {/* Card background — fades in after images settle */}
                      <motion.div
                        className="absolute inset-0"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: REVEAL_BG_DELAY + i * 0.06, ease: 'easeOut' }}
                        style={{
                          borderRadius: 20,
                          background: isSelected ? 'rgba(0,0,0,0.06)' : 'rgba(0,0,0,0.04)',
                          outline: isSelected ? '1.5px solid #0f0f0f' : '1.5px solid transparent',
                        }}
                      />

                      {/* Content */}
                      <div className="relative flex items-center gap-4 p-5">
                        <motion.div
                          className="flex-1 min-w-0"
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.45, delay: REVEAL_TEXT_DELAY + i * 0.06, ease: 'easeOut' }}
                        >
                          <p className="text-[16px] font-medium text-black leading-[18px]">{title}</p>
                          <p className="text-[14px] text-black/56 mt-1 leading-[18px]">{subtitle}</p>
                          {reason && (
                            <motion.div
                              className="inline-flex items-center gap-1 mt-2 pl-1.5 pr-2 py-[3px] rounded-full"
                              initial={{ opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.4, delay: REVEAL_TEXT_DELAY + i * 0.06 + 0.15, ease: 'easeOut' }}
                              style={{
                                border: '1px solid rgba(124, 58, 237, 0.4)',
                                background: 'rgba(192, 132, 252, 0.10)',
                              }}
                            >
                              <svg className="w-[15px] h-[15px] shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden>
                                <path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3z" fill="rgb(124, 58, 237)" />
                                <circle cx="18.5" cy="5.5" r="1" fill="rgb(124, 58, 237)" />
                                <circle cx="5.5" cy="18.5" r="0.8" fill="rgb(124, 58, 237)" />
                              </svg>
                              <motion.span
                                className="text-[12px] font-medium tracking-tight leading-none"
                                style={{
                                  background: 'linear-gradient(90deg, rgb(109,40,217) 0%, rgb(192,132,252) 50%, rgb(109,40,217) 100%)',
                                  backgroundSize: '220% 100%',
                                  WebkitBackgroundClip: 'text',
                                  backgroundClip: 'text',
                                  WebkitTextFillColor: 'transparent',
                                  color: 'transparent',
                                }}
                                animate={{ backgroundPositionX: ['0%', '-200%'] }}
                                transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
                              >
                                {reason}
                              </motion.span>
                            </motion.div>
                          )}
                        </motion.div>

                        {/* Image — always visible, layoutId carries it from float position */}
                        <motion.div
                          layoutId={id}
                          className="shrink-0 overflow-hidden"
                          style={{ width: 72, height: 72, borderRadius: 12 }}
                          transition={{ duration: REORG_DURATION, ease: [0.32, 0.72, 0, 1] }}
                        >
                          <img src={src} alt={title} className="w-full h-full object-cover" />
                        </motion.div>
                      </div>
                    </motion.button>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Floating avatars (hand-picked only) ───────────── */}
        <AnimatePresence>
          {step === 'hand-picked' && GOALS.filter(g => g.top != null && g.left != null).map(({ id, src, top, left }, i) => (
            <motion.div
              key={id}
              className="absolute pointer-events-none"
              style={{ top, left, width: 72, height: 72 }}
              initial={{ opacity: 0, scale: 0.85, y: 60 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                opacity: { duration: 0.9, delay: 0.4 + i * 0.18, ease: TITLE_EASE },
                scale:   { duration: 1.1, delay: 0.4 + i * 0.18, ease: TITLE_EASE },
                y:       { duration: 1.2, delay: 0.4 + i * 0.18, ease: TITLE_EASE },
              }}
            >
              <motion.div
                layoutId={id}
                className="overflow-hidden"
                style={{ width: 72, height: 72, borderRadius: 12 }}
                animate={{
                  y:      [0, -FLOAT[i].yAmp,        FLOAT[i].yAmp * 0.4, -FLOAT[i].yAmp * 0.7,  0],
                  x:      [0,  FLOAT[i].xAmp,       -FLOAT[i].xAmp * 0.5, FLOAT[i].xAmp * 0.3,   0],
                  rotate: [0,  FLOAT[i].rot,        -FLOAT[i].rot * 0.6,  FLOAT[i].rot * 0.4,    0],
                }}
                transition={{
                  duration: 5.5 * FLOAT[i].durationScale,
                  delay:    LIFT_DELAY + LIFT_DURATION + FLOAT[i].delay,
                  repeat:   Infinity,
                  ease:     'easeInOut',
                }}
              >
                <img src={src} alt="" className="w-full h-full object-cover" />
              </motion.div>
            </motion.div>
          ))}
        </AnimatePresence>

      </div>

      <div className="shrink-0 px-4 pb-2 pt-3">
        <motion.button
          onClick={buttonActive ? onNext : undefined}
          animate={{
            backgroundColor: buttonActive ? '#0f0f0f' : 'rgba(0,0,0,0.04)',
            color:            buttonActive ? '#ffffff' : 'rgba(0,0,0,0.4)',
          }}
          transition={{ duration: 0.3 }}
          className="w-full rounded-2xl py-4 text-base font-medium"
          whileTap={buttonActive ? { scale: 0.98 } : {}}
        >
          Next
        </motion.button>
        <div className="flex justify-center mt-2 pb-2">
          <div className="w-[134px] h-[5px] rounded-full bg-black/[0.04]" />
        </div>
      </div>
    </div>
  )
}
