import { motion } from 'framer-motion'
import ModalHeader from './shared/ModalHeader'

const imgAvatar1 = 'http://localhost:3845/assets/059961ddf66f576d5161a5079f3e43c803f0a134.png'
const imgAvatar2 = 'http://localhost:3845/assets/40c57dff9790fbaba49c0a8f953de90193804fb8.png'
const imgAvatar3 = 'http://localhost:3845/assets/6bdfe0ce1febeb904e8dd2a92685709c2be0f1bc.png'
const imgAvatar4 = 'http://localhost:3845/assets/ce789d0bea44bbd06e7c5db7ceeab3fd3f12c424.png'

// Positions from Figma: absolute within content div (which starts right below header ~126px)
// Figma absolute coords: top/left relative to the flex-1 content container
const AVATARS = [
  { src: imgAvatar1, top: 282, left: 108,  delay: 0.05 },
  { src: imgAvatar3, top: 394, left: 180,  delay: 0.18 },
  { src: imgAvatar2, top: 294, left: 269,  delay: 0.30 },
  { src: imgAvatar4, top: 365, left: 18,   delay: 0.42 },
]

type Props = { onBack?: () => void; onClose?: () => void; onNext?: () => void }

export default function GoalsIntroScreen({ onBack, onClose, onNext }: Props) {
  return (
    <div className="flex flex-col w-full h-full bg-white">
      <ModalHeader onBack={onBack} onClose={onClose} progress={{ total: 6, current: 1 }} />

      {/* Content — flex-1, relative so avatars can be absolute within it */}
      <div className="flex-1 relative">
        {/* Centered title with top padding matching Figma's pt-[160px] */}
        <motion.div
          className="absolute left-0 right-0 flex justify-center px-4"
          style={{ top: 160 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <h1 className="text-[32px] font-medium leading-[36px] text-black text-center max-w-[280px]">
            We hand picked some goals for you
          </h1>
        </motion.div>

        {/* Avatars at exact Figma coordinates */}
        {AVATARS.map(({ src, top, left, delay }, i) => (
          <motion.div
            key={i}
            className="absolute rounded-[12px] overflow-hidden"
            style={{ top, left, width: 72, height: 72 }}
            initial={{ opacity: 0, scale: 0.72 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.42, delay, ease: [0.34, 1.4, 0.64, 1] }}
          >
            <img src={src} alt="" className="w-full h-full object-cover" />
          </motion.div>
        ))}
      </div>

      <div className="shrink-0 px-4 pb-2">
        <motion.button
          onClick={onNext}
          className="w-full bg-black text-white rounded-2xl py-4 text-base font-medium"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.6, ease: 'easeOut' }}
          whileTap={{ scale: 0.98 }}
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
