type ModalHeaderProps = {
  onBack?: () => void
  onClose?: () => void
  progress?: { total: number; current: number }
}

export default function ModalHeader({ onBack, onClose, progress = { total: 6, current: 1 } }: ModalHeaderProps) {
  return (
    <div className="shrink-0 w-full">
      {/* Status bar */}
      <div className="flex items-center justify-between px-6 pt-4 pb-0 h-[54px]">
        <span className="text-[17px] font-semibold text-black">9:41</span>
        <div className="absolute left-1/2 -translate-x-1/2 top-[9px] w-[124px] h-[37px] bg-black rounded-[20px] overflow-hidden pointer-events-none" />
        <div className="flex items-center gap-1.5">
          <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
            <rect x="0" y="3" width="3" height="9" rx="1" fill="black" />
            <rect x="4.5" y="2" width="3" height="10" rx="1" fill="black" />
            <rect x="9" y="1" width="3" height="11" rx="1" fill="black" />
            <rect x="13.5" y="0" width="3" height="12" rx="1" fill="black" />
          </svg>
          <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
            <path d="M8 2.4C10.4 2.4 12.56 3.44 14.08 5.12L15.52 3.68C13.6 1.36 10.96 0 8 0C5.04 0 2.4 1.36 0.48 3.68L1.92 5.12C3.44 3.44 5.6 2.4 8 2.4Z" fill="black" />
            <path d="M8 5.6C9.6 5.6 11.04 6.32 12.08 7.44L13.52 6C12.08 4.48 10.16 3.52 8 3.52C5.84 3.52 3.92 4.48 2.48 6L3.92 7.44C4.96 6.32 6.4 5.6 8 5.6Z" fill="black" />
            <path d="M8 8.8C8.96 8.8 9.84 9.2 10.48 9.84L8 12.4L5.52 9.84C6.16 9.2 7.04 8.8 8 8.8Z" fill="black" />
          </svg>
          <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
            <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="black" strokeOpacity="0.35" />
            <rect x="2" y="2" width="17" height="8" rx="2" fill="black" />
            <path d="M23 4.5V7.5C23.8 7.17 24.5 6.67 24.5 6C24.5 5.33 23.8 4.83 23 4.5Z" fill="black" fillOpacity="0.4" />
          </svg>
        </div>
      </div>

      {/* Nav row: back | progress | close */}
      <div className="relative flex items-center justify-between px-4 h-[72px]">
        {/* Back button */}
        <button
          onClick={onBack}
          className="w-11 h-11 rounded-full bg-black/[0.08] flex items-center justify-center shrink-0"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M12 15L7 10L12 5" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Progress bar — absolutely centered */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-1">
          {Array.from({ length: progress.total }).map((_, i) => (
            <div
              key={i}
              className="h-[3px] w-[13px] rounded-full transition-colors"
              style={{ background: i < progress.current ? '#0f0f0f' : 'rgba(0,0,0,0.08)' }}
            />
          ))}
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="w-11 h-11 rounded-full bg-black/[0.08] flex items-center justify-center shrink-0"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M5 5L15 15M15 5L5 15" stroke="black" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  )
}
