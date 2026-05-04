import { useState } from 'react'
import { motion } from 'framer-motion'
import ModalHeader from './shared/ModalHeader'

const imgEnergy = 'http://localhost:3845/assets/ce789d0bea44bbd06e7c5db7ceeab3fd3f12c424.png'
const imgSleep  = 'http://localhost:3845/assets/6bdfe0ce1febeb904e8dd2a92685709c2be0f1bc.png'
const imgFocus  = 'http://localhost:3845/assets/40c57dff9790fbaba49c0a8f953de90193804fb8.png'
const imgStress = 'http://localhost:3845/assets/059961ddf66f576d5161a5079f3e43c803f0a134.png'

const GOALS = [
  { id: 'goal-energy', title: 'More energy',      subtitle: 'Feel less fatigued through the day',   img: imgEnergy },
  { id: 'goal-sleep',  title: 'Better sleep',     subtitle: 'Improve sleep quality and recovery',   img: imgSleep  },
  { id: 'goal-focus',  title: 'Sharper focus',    subtitle: 'Stay clear and productive longer',     img: imgFocus  },
  { id: 'goal-stress', title: 'Stress reduction', subtitle: 'Manage stress and feel more balanced', img: imgStress },
]

type AnimParams = {
  headerY: number; headerDuration: number; cardY: number; cardDuration: number
  staggerDelay: number; staggerStart: number; sharedDuration: number; buttonDuration: number
}
type Props = { onBack?: () => void; onClose?: () => void; onNext?: () => void; anim: AnimParams }

export default function GoalOptionsScreen({ onBack, onClose, onNext, anim }: Props) {
  const [selected, setSelected] = useState<Set<string>>(new Set())

  const MAX = 3
  const p = anim

  function toggle(id: string) {
    setSelected(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else if (next.size < MAX) {
        next.add(id)
      }
      return next
    })
  }

  const hasSelection = selected.size > 0
  const atMax = selected.size >= MAX

  const listVariants = {
    hidden: {},
    show: {
      transition: { staggerChildren: p.staggerDelay, delayChildren: p.staggerStart },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: p.cardY },
    show:   { opacity: 1, y: 0, transition: { duration: p.cardDuration, ease: [0.25, 0.1, 0.25, 1] as const } },
  }

  return (
    <div className="flex flex-col w-full h-full bg-white">
      <ModalHeader onBack={onBack} onClose={onClose} progress={{ total: 6, current: 1 }} />

      <motion.div
        className="shrink-0 px-4 pb-6 pt-3"
        initial={{ opacity: 0, y: p.headerY }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: p.headerDuration, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <h1 className="text-[32px] font-medium leading-[36px] text-black">
          What would you like{'\n'}to work on?
        </h1>
        <p className="mt-3 text-base text-black/56">Pick up to {MAX}</p>
        <p className="mt-1 text-sm text-black/36">You can always adjust these later</p>
      </motion.div>

      <div className="flex-1 overflow-y-auto px-4">
        <motion.div
          className="flex flex-col gap-3"
          variants={listVariants}
          initial="hidden"
          animate="show"
        >
          {GOALS.map(({ id, title, subtitle, img }) => {
            const isSelected = selected.has(id)
            return (
              <motion.button
                key={id}
                variants={cardVariants}
                onClick={() => toggle(id)}
                className="w-full text-left flex items-center gap-4 p-5"
                animate={{
                  opacity: atMax && !isSelected ? 0.4 : 1,
                }}
                transition={{ duration: 0.2 }}
                style={{
                  borderRadius: 20,
                  background: isSelected ? 'rgba(0,0,0,0.06)' : 'rgba(0,0,0,0.04)',
                  outline: isSelected ? '1.5px solid rgba(0,0,0,0.15)' : '1.5px solid transparent',
                }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex-1 min-w-0">
                  <p className="text-base font-medium text-black leading-[18px]">{title}</p>
                  <p className="text-sm text-black/56 mt-1 leading-[18px]">{subtitle}</p>
                </div>
                <motion.div
                  layoutId={id}
                  className="shrink-0 overflow-hidden"
                  style={{ width: 72, height: 72, borderRadius: 12 }}
                  transition={{ duration: p.sharedDuration, ease: [0.32, 0.72, 0, 1] }}
                >
                  <img src={img} alt={title} className="w-full h-full object-cover" />
                </motion.div>
              </motion.button>
            )
          })}
        </motion.div>
      </div>

      <motion.div layoutId="screen-footer" className="shrink-0 px-4 pb-2 pt-4">
        <motion.button
          onClick={hasSelection ? onNext : undefined}
          animate={{
            backgroundColor: hasSelection ? '#0f0f0f' : 'rgba(0,0,0,0.04)',
            color: hasSelection ? '#ffffff' : 'rgba(0,0,0,0.64)',
          }}
          transition={{ duration: p.buttonDuration }}
          className="w-full rounded-2xl py-4 text-base font-medium"
          whileTap={hasSelection ? { scale: 0.98 } : {}}
        >
          Next
        </motion.button>
        <div className="flex justify-center mt-2 pb-2">
          <div className="w-[134px] h-[5px] rounded-full bg-black/[0.04]" />
        </div>
      </motion.div>
    </div>
  )
}
