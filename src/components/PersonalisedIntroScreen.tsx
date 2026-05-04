import { useEffect } from 'react'
import { motion } from 'framer-motion'
import ModalHeader from './shared/ModalHeader'

type Props = { onBack?: () => void; onClose?: () => void; onNext?: () => void }

const words = ['Based', 'on', 'everything', 'you', 'told', 'me', 'about', 'you']

export default function PersonalisedIntroScreen({ onBack, onClose, onNext }: Props) {
  // Auto-advance after word-by-word animation completes
  useEffect(() => {
    const t = setTimeout(() => onNext?.(), 3200)
    return () => clearTimeout(t)
  }, [onNext])

  return (
    <div className="flex flex-col w-full h-full bg-white">
      <ModalHeader onBack={onBack} onClose={onClose} progress={{ total: 6, current: 1 }} />

      <div className="flex-1 flex flex-col items-center justify-center px-4">
        <h1
          className="text-[32px] font-medium leading-[40px] text-black text-center max-w-[300px]"
          aria-label="Based on everything you told me about you"
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              className="inline-block mr-[0.22em]"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            >
              {word}
            </motion.span>
          ))}
        </h1>
      </div>

      <div className="shrink-0 px-4 pb-2">
        <div className="w-full rounded-2xl py-4 text-base font-medium text-black/40 bg-black/[0.04] text-center select-none">
          Next
        </div>
        <div className="flex justify-center mt-2 pb-2">
          <div className="w-[134px] h-[5px] rounded-full bg-black/[0.04]" />
        </div>
      </div>
    </div>
  )
}
