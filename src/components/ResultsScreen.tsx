import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import NumberFlow from '@number-flow/react'
import ModalHeader from './shared/ModalHeader'

// ── Shared animation tokens (matched to existing screens) ───────────────────
const TITLE_WORD_DURATION       = 1.2
const TITLE_WORD_STAGGER        = 0.07
const TITLE_ENTRY_EASE: [number, number, number, number] = [0.45, 0, 0.55, 1]
const TITLE_EXIT_EASE:  [number, number, number, number] = [0.22, 1, 0.36, 1]
const TITLE_EXIT_STAGGER        = 0.045
const TITLE_EXIT_WORD_DURATION  = 0.55

// Dot-grid timing — slowed for a calm, considered reveal
const FILL_DURATION         = 1.6
const COUNT_TICK_DURATION   = 3.0   // slightly faster — still smooth, less sluggish
const DOT_INTRO_STAGGER     = 0.045
const DOT_INTRO_DURATION    = 1.1
// Stagger × dots + per-dot duration = COUNT_TICK_DURATION so the colour wave
// is exactly synced with the count animation (same start, same end).
// 18 × 0.12 + 0.84 = 3.0 s = COUNT_TICK_DURATION.
const DOT_FILL_STAGGER      = 0.12
const DOT_FILL_DURATION     = 0.84
const COLOR_FILL_HEAD_DELAY = 0.7
const GRID_INTRO_DELAY      = 1.1     // dots start a bit earlier so the visual feels lively
const TITLE_TO_GRID_DELAY   = 1.7     // count + colour-fill still wait for the title to fully land

// Auto-advance per step (ms). null = stay (wait for user tap).
const AUTO_ADVANCE: Record<Step, number | null> = {
  start:   5500,    // longer linger — reads title and subtitle comfortably
  partial: null,    // wait for user tap to do the 18 → 82 reveal
  full:    null,
}

export type ResultsStep = 'start' | 'partial' | 'full'
type Step = ResultsStep

const PARTIAL_COUNT = 18
const FULL_COUNT    = 82  // stays 2-digit like 18 → no layout shift in the count
const PARTIAL_COLOR = '#f0c781' // amber
const FULL_COLOR    = '#7c5fe0' // deeper, more saturated violet for the full reveal

// 10×10 grid → 100 dots
const COLS = 10
const ROWS = 10

// Bottom-left triangular cluster of 18 dots (rows 6–9, growing toward bottom-left)
function buildPartialSet(): Set<number> {
  const s = new Set<number>()
  // Row 9 (bottom): cols 0-5 (6)
  for (let c = 0; c <= 5; c++) s.add(9 * COLS + c)
  // Row 8: cols 0-4 (5)
  for (let c = 0; c <= 4; c++) s.add(8 * COLS + c)
  // Row 7: cols 0-3 (4)
  for (let c = 0; c <= 3; c++) s.add(7 * COLS + c)
  // Row 6: cols 0-2 (3)
  for (let c = 0; c <= 2; c++) s.add(6 * COLS + c)
  return s
}
function buildFullSet(): Set<number> {
  // ALL 100 dots filled — the "82 vs 100" distinction is shown by the count
  // number; visually it's a single purple gradient washing across the grid.
  const s = new Set<number>()
  for (let i = 0; i < ROWS * COLS; i++) s.add(i)
  return s
}
const PARTIAL_SET = buildPartialSet()
const FULL_SET    = buildFullSet()

// Titles are authored as line[words] so every screen always renders on exactly 2 lines.
const COPY = {
  start: {
    titleLines: [
      ['Well', 'done,', 'Anshul.'],
      ['That’s', 'a', 'great', 'help'],
    ],
    subtitle: 'You have more data from your tests\nthan most members at this stage' as string | undefined,
  },
  partial: {
    titleLines: [
      ['We', 'can', 'start', 'spotting'],
      ['some', 'patterns'],
    ],
  },
  full: {
    titleLines: [
      ['And', 'together', 'we’ll'],
      ['paint', 'the', 'full', 'picture'],
    ],
    subtitle: 'We know which tests will close\nthe gap' as string | undefined,
  },
} as const

type Props = { onBack?: () => void; onClose?: () => void; onNext?: () => void; initialStep?: ResultsStep }

// Button is disabled until the partial reveal (18) finishes.
// Title (~1.7s) + dot intro/fill (~3s) + count (~3.4s starting at 1.7s) ⇒ ~5.5s.
const PARTIAL_READY_AT = 5500

export default function ResultsScreen({ onBack, onClose, onNext, initialStep = 'start' }: Props) {
  const [step, setStep] = useState<Step>(initialStep)
  const [buttonReady, setButtonReady] = useState(initialStep === 'full')
  // If the user lands directly on "full" via DialKit, we treat the grid as if
  // it's already in its end-state — no fade-in, no count roll, no colour wave.
  const [skipIntro] = useState(initialStep === 'full')

  useEffect(() => {
    setStep(initialStep)
    setButtonReady(initialStep === 'full')
  }, [initialStep])

  useEffect(() => {
    const delay = AUTO_ADVANCE[step]
    if (delay == null) return
    const t = setTimeout(() => {
      setStep(s => (s === 'start' ? 'partial' : s === 'partial' ? 'full' : s))
    }, delay)
    return () => clearTimeout(t)
  }, [step])

  // Manage button readiness per step
  useEffect(() => {
    if (step === 'start') {
      setButtonReady(false)
    } else if (step === 'partial') {
      setButtonReady(false)
      const t = setTimeout(() => setButtonReady(true), PARTIAL_READY_AT)
      return () => clearTimeout(t)
    } else if (step === 'full') {
      setButtonReady(true)
    }
  }, [step])

  // Determine which dot-grid props to feed in (the grid stays mounted across
  // partial → full so dot colors and count number tween smoothly).
  const showGrid = step !== 'start'
  const gridCount   = step === 'full'    ? FULL_COUNT   : PARTIAL_COUNT
  const gridColor   = step === 'full'    ? FULL_COLOR   : PARTIAL_COLOR
  const gridFillSet = step === 'full'    ? FULL_SET     : PARTIAL_SET

  return (
    <div className="flex flex-col w-full h-full bg-white">
      <ModalHeader onBack={onBack} onClose={onClose} progress={{ total: 5, current: 1 }} />

      {/* Content area with absolutely-positioned title (matches TopicIntroductionScreen) */}
      <div className="flex-1 relative overflow-hidden">

        {/* Title — absolute at top-12. mode="wait" gives a clean beat between titles */}
        <AnimatePresence mode="wait">
          {step === 'start' && (
            <TitleLayer key="t-start" lines={COPY.start.titleLines} subtitle={COPY.start.subtitle} />
          )}
          {step === 'partial' && (
            <TitleLayer key="t-partial" lines={COPY.partial.titleLines} />
          )}
          {step === 'full' && (
            <TitleLayer key="t-full" lines={COPY.full.titleLines} subtitle={COPY.full.subtitle} />
          )}
        </AnimatePresence>

        {/* Dot grid — mounts on partial, persists into full so colors + count tween */}
        <AnimatePresence>
          {showGrid && (
            <motion.div
              key="grid"
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: GRID_INTRO_DELAY - 0.3, ease: TITLE_ENTRY_EASE }}
            >
              <DotGridReveal count={gridCount} color={gridColor} fillSet={gridFillSet} skipIntro={skipIntro} />
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Footer */}
      <div className="shrink-0 px-4 pb-2 pt-2">
        <motion.button
          onClick={buttonReady ? () => {
            if (step === 'partial')    setStep('full')
            else if (step === 'full')  onNext?.()
          } : undefined}
          animate={{
            backgroundColor: buttonReady ? '#0f0f0f' : 'rgba(0,0,0,0.04)',
            color:           buttonReady ? '#ffffff' : 'rgba(0,0,0,0.4)',
          }}
          transition={{ duration: 0.4, ease: TITLE_ENTRY_EASE }}
          className="w-full rounded-2xl py-4 text-base font-medium"
          whileTap={buttonReady ? { scale: 0.97 } : {}}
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

/**
 * Title layer — matches TopicIntroductionScreen's "based-on" step:
 *   - absolute, top-12, centered horizontally
 *   - per-word entry: opacity 0 → 1, ease [0.45, 0, 0.55, 1], 1.2s, 0.07s stagger
 *   - per-word exit:  opacity 1 → 0, ease [0.22, 1, 0.36, 1], 0.55s, 0.045s stagger
 */
function TitleLayer({ lines, subtitle }: { lines: readonly (readonly string[])[]; subtitle?: string }) {
  // Flatten to count for stagger / subtitle delay
  const totalWords = lines.reduce((n, line) => n + line.length, 0)

  return (
    <div className="absolute inset-x-0 top-12 flex flex-col items-center px-4 pointer-events-none">
      <h1 className="text-[32px] font-medium leading-[32px] tracking-[-0.01em] text-black text-center">
        {lines.map((line, lineIdx) => {
          // Compute the word index offset for stagger continuity across lines.
          const offset = lines.slice(0, lineIdx).reduce((n, l) => n + l.length, 0)
          return (
            <span key={lineIdx} className="block whitespace-nowrap">
              {line.map((word, i) => {
                const idx = offset + i
                return (
                  <motion.span
                    key={i}
                    className="inline-block mr-[0.22em]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: TITLE_EXIT_WORD_DURATION, delay: idx * TITLE_EXIT_STAGGER, ease: TITLE_EXIT_EASE } }}
                    transition={{ duration: TITLE_WORD_DURATION, delay: idx * TITLE_WORD_STAGGER, ease: TITLE_ENTRY_EASE }}
                  >{word}</motion.span>
                )
              })}
            </span>
          )
        })}
      </h1>
      {subtitle && (
        <motion.p
          className="mt-3 text-[14px] leading-[20px] text-black/65 text-center max-w-[320px] whitespace-pre-line"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: TITLE_EXIT_EASE } }}
          transition={{ duration: 0.9, delay: totalWords * TITLE_WORD_STAGGER + 0.4, ease: TITLE_ENTRY_EASE }}
        >{subtitle}</motion.p>
      )}
    </div>
  )
}

function DotGridReveal({
  count,
  color,
  fillSet,
  skipIntro = false,
}: {
  count: number
  color: string
  fillSet: Set<number>
  skipIntro?: boolean
}) {
  // Display value for NumberFlow.
  // skipIntro = true means the user jumped directly to "Full" — we treat the
  // visual starting state as the END of step 2 (count = 18, partial cluster
  // amber) and then run the same transition as pressing Next on step 2.
  const initialDisplay = skipIntro ? PARTIAL_COUNT : 0
  const [display, setDisplay] = useState(initialDisplay)

  useEffect(() => {
    const t = setTimeout(() => setDisplay(count), TITLE_TO_GRID_DELAY * 1000)
    return () => clearTimeout(t)
  }, [count])

  const SPACING = 26
  const DOT_R   = 4.5    // bigger dots
  const w = (COLS - 1) * SPACING
  const h = (ROWS - 1) * SPACING
  const pad = 16
  const totalW = w + pad * 2
  const totalH = h + pad * 2
  const cx = totalW / 2
  const cy = totalH / 2

  // White area is a SQUARE that hides the central 4×4 dots, showing 3 rows + 3
  // columns of dots around it on each side.
  const GUARD_HALF_W = 45
  const GUARD_HALF_H = 45
  const FADE_HALF_W  = 62
  const FADE_HALF_H  = 62

  return (
    <div className="relative" style={{ width: totalW, height: totalH }}>
      <svg width={totalW} height={totalH} viewBox={`0 0 ${totalW} ${totalH}`} className="block">
        {Array.from({ length: ROWS * COLS }).map((_, i) => {
          const r = Math.floor(i / COLS)
          const c = i % COLS
          const x = pad + c * SPACING
          const y = pad + r * SPACING
          const isFilled = fillSet.has(i)

          // Intro sweep: bottom-left → top-right (matches the fill direction so
          // both waves trace the same path).
          const introDiagonal = (ROWS - 1 - r) + c
          const introDelay    = GRID_INTRO_DELAY + introDiagonal * DOT_INTRO_STAGGER

          // Fill / completion sweep: bottom-left → top-right.
          // ALWAYS starts at TITLE_TO_GRID_DELAY (in sync with the count animation),
          // so the count rolling and the colour painting run together.
          const fillDiagonal  = (ROWS - 1 - r) + c
          const fillDelay     = TITLE_TO_GRID_DELAY + fillDiagonal * DOT_FILL_STAGGER

          // Fade out dots behind the centred count + label using a rectangular guard.
          const dx = Math.abs(x - cx)
          const dy = Math.abs(y - cy)
          const fx = Math.max(0, Math.min(1, (dx - GUARD_HALF_W) / (FADE_HALF_W - GUARD_HALF_W)))
          const fy = Math.max(0, Math.min(1, (dy - GUARD_HALF_H) / (FADE_HALF_H - GUARD_HALF_H)))
          const centerFade = Math.max(fx, fy)

          const finalFill = isFilled ? color : 'rgba(0,0,0,0.10)'
          // When skipIntro: the initial visual state is the END of step 2
          // (partial cluster amber, the rest gray). The fill prop change to
          // `finalFill` then runs the normal partial → full colour wave.
          const initialFill = skipIntro
            ? (PARTIAL_SET.has(i) ? PARTIAL_COLOR : 'rgba(0,0,0,0.10)')
            : 'rgba(0,0,0,0.10)'
          return (
            // Outer group adds a small scale bump that fires on `isFilled`
            // change — composes with the inner intro scale.
            <motion.g
              key={i}
              initial={{ scale: 1 }}
              animate={{ scale: isFilled ? [1, 1.22, 1] : 1 }}
              transition={{
                scale: {
                  duration: 0.7,
                  delay: fillDelay,
                  times: [0, 0.5, 1],
                  ease: 'easeOut',
                },
              }}
              style={{ transformOrigin: `${x}px ${y}px`, transformBox: 'fill-box' as 'fill-box' }}
            >
              <motion.circle
                cx={x}
                cy={y}
                r={DOT_R}
                initial={skipIntro
                  ? { opacity: centerFade, scale: 1, fill: initialFill }
                  : { opacity: 0, scale: 0.85, fill: initialFill }}
                animate={{
                  opacity: centerFade,
                  scale: 1,
                  fill: finalFill,
                }}
                transition={{
                  opacity: skipIntro
                    ? { duration: 0 }
                    : { duration: DOT_INTRO_DURATION, delay: introDelay, ease: [0.22, 1, 0.36, 1] },
                  scale: skipIntro
                    ? { duration: 0 }
                    : { duration: DOT_INTRO_DURATION, delay: introDelay, ease: [0.22, 1, 0.36, 1] },
                  fill: {
                    duration: DOT_FILL_DURATION,
                    delay: fillDelay,
                    ease: [0.45, 0, 0.55, 1],
                  },
                }}
                style={{ transformOrigin: `${x}px ${y}px` }}
              />
            </motion.g>
          )
        })}
      </svg>

      {/* Number + label centered. Number sits in a fixed 2-digit slot so 18 → 82 doesn't shift sideways. */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <motion.div
          style={{
            width: '2.1ch',
            display: 'flex',
            justifyContent: 'flex-end',
            fontSize: 56,
            fontWeight: 500,
            lineHeight: 1,
            letterSpacing: '-0.02em',
            color: '#000',
            fontVariantNumeric: 'tabular-nums',
          }}
          initial={skipIntro ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={skipIntro ? { duration: 0 } : { duration: 0.7, delay: TITLE_TO_GRID_DELAY, ease: [0.22, 1, 0.36, 1] }}
        >
          <NumberFlow
            value={display}
            transformTiming={{ duration: COUNT_TICK_DURATION * 1000, easing: 'cubic-bezier(0.25, 0.1, 0.25, 1)' }}
            spinTiming={{ duration: COUNT_TICK_DURATION * 1000, easing: 'cubic-bezier(0.25, 0.1, 0.25, 1)' }}
            opacityTiming={{ duration: 700, easing: 'cubic-bezier(0.25, 0.1, 0.25, 1)' }}
          />
        </motion.div>
        <motion.p
          className="-mt-1 text-[14px] leading-[18px] text-black"
          initial={skipIntro ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={skipIntro ? { duration: 0 } : { duration: 0.7, delay: TITLE_TO_GRID_DELAY + 0.15, ease: [0.22, 1, 0.36, 1] }}
        >Health markers</motion.p>
      </div>
    </div>
  )
}

