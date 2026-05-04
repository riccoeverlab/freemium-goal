const CHECK_ITEMS = [
  'Get clarity on your health goals',
  'Track your progress over time',
  'Build daily habits',
  'On-going follow up with doctor',
]

const NAV_ITEMS = [
  { label: 'Overview', icon: HomeIcon, active: false },
  { label: 'Biomarkers', icon: BiomarkersIcon, active: false },
  { label: 'Plan', icon: PlanIcon, active: true },
  { label: 'Services', icon: ServicesIcon, active: false },
  { label: 'More', icon: MoreIcon, active: false },
]

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M3 8L6.5 11.5L13 5"
        stroke="#22C55E"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function HomeIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M3 9.5L12 3L21 9.5V20C21 20.55 20.55 21 20 21H15V15H9V21H4C3.45 21 3 20.55 3 20V9.5Z"
        stroke={active ? '#000' : '#999'}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function BiomarkersIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="3" stroke={active ? '#000' : '#999'} strokeWidth="1.5" />
      <path
        d="M12 3C7.03 3 3 7.03 3 12C3 16.97 7.03 21 12 21C16.97 21 21 16.97 21 12"
        stroke={active ? '#000' : '#999'}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M17 3L21 7M21 3L17 7"
        stroke={active ? '#000' : '#999'}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function PlanIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M3 6H9M3 12H15M3 18H9"
        stroke={active ? '#000' : '#999'}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect x="13" y="10" width="8" height="8" rx="1" stroke={active ? '#000' : '#999'} strokeWidth="1.5" />
    </svg>
  )
}

function ServicesIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="8" height="8" rx="1.5" stroke={active ? '#000' : '#999'} strokeWidth="1.5" />
      <rect x="13" y="3" width="8" height="8" rx="1.5" stroke={active ? '#000' : '#999'} strokeWidth="1.5" />
      <rect x="3" y="13" width="8" height="8" rx="1.5" stroke={active ? '#000' : '#999'} strokeWidth="1.5" />
      <rect x="13" y="13" width="8" height="8" rx="1.5" stroke={active ? '#000' : '#999'} strokeWidth="1.5" />
    </svg>
  )
}

function MoreIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="5" cy="12" r="1.5" fill={active ? '#000' : '#999'} />
      <circle cx="12" cy="12" r="1.5" fill={active ? '#000' : '#999'} />
      <circle cx="19" cy="12" r="1.5" fill={active ? '#000' : '#999'} />
    </svg>
  )
}

function HeartRateChart() {
  const bars = [
    { height: 34, day: 'M', active: false },
    { height: 56, day: 'T', active: true },
    { height: 44, day: 'W', active: false },
    { height: 31, day: 'T', active: false },
    { height: 50, day: 'F', active: true },
    { height: 43, day: 'S', active: true },
    { height: 49, day: 'S', active: true },
  ]
  const maxH = 64

  return (
    <div
      className="rounded-2xl overflow-hidden p-3 w-44"
      style={{
        background: 'rgba(0,0,0,0.24)',
        backdropFilter: 'blur(42px)',
        border: '0.3px solid rgba(255,255,255,0.16)',
      }}
    >
      <div className="flex items-center justify-between mb-1">
        <div>
          <p className="text-white/70 text-[7px] uppercase tracking-widest font-mono">Heart rate</p>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-white text-[13px] font-medium">72 bpm</span>
          </div>
          <p className="text-white/56 text-[8px] mt-0.5">Today</p>
        </div>
        <div
          className="text-white text-[8px] font-medium px-1.5 py-0.5 rounded"
          style={{ background: 'rgba(255,255,255,0.24)', backdropFilter: 'blur(8px)' }}
        >
          Garmin
        </div>
      </div>
      <div className="flex items-end gap-1.5 h-16 mt-1">
        {bars.map((bar, i) => (
          <div key={i} className="flex flex-col items-center flex-1 h-full justify-end gap-1">
            <div className="w-2 rounded-t-full relative flex-shrink-0" style={{ height: bar.height }}>
              <div
                className="absolute inset-0 rounded-t-full"
                style={{ background: 'rgba(255,255,255,0.06)' }}
              />
              <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
                style={{ background: bar.active ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.3)' }}
              />
            </div>
            <span className="text-white/56 text-[7px]">{bar.day}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function HeroSection() {
  return (
    <div className="relative w-full overflow-hidden" style={{ height: 240 }}>
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(160deg, #b2dfdb 0%, #80cbc4 25%, #4db6ac 55%, #26a69a 80%, #00897b 100%)',
        }}
      />
      {/* Decorative shapes to give a photo-like feel */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -bottom-8 -left-8 w-56 h-56 rounded-full bg-teal-300/40" />
        <div className="absolute top-4 right-12 w-32 h-32 rounded-full bg-white/10" />
        <div className="absolute bottom-0 left-1/4 w-48 h-48 rounded-full bg-emerald-600/30" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/10" />
      <div className="absolute bottom-4 right-4">
        <HeartRateChart />
      </div>
    </div>
  )
}

export default function EntryPointHeroCard({ onGetStarted }: { onGetStarted?: () => void }) {
  return (
    <div
      className="relative flex flex-col w-full h-full overflow-hidden bg-white"
      style={{  }}
    >
      {/* Status bar */}
      <div className="flex items-center justify-between px-6 pt-4 pb-2 shrink-0">
        <span className="text-[17px] font-semibold text-black">9:41</span>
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

      {/* Page header */}
      <div className="px-4 pb-6 shrink-0">
        <h1 className="text-2xl font-medium leading-tight">
          <span className="text-black">Build your plan,</span>
          <br />
          <span className="text-black/50">personalised by specialists</span>
        </h1>
      </div>

      {/* Main content */}
      <div className="flex-1 px-4 pb-28 overflow-y-auto">
        <div
          className="rounded-3xl overflow-hidden border border-black/10"
          style={{ boxShadow: '0 8px 12px -3px rgba(0,0,0,0.02), 0 4px 8px -4px rgba(0,0,0,0.02)' }}
        >
          <HeroSection />
          <div className="p-5">
            <h2 className="text-xl font-medium text-black mb-4">Begin your care journey</h2>
            <div className="flex flex-col">
              {CHECK_ITEMS.map((item, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-3 py-2 h-[34px] ${i < CHECK_ITEMS.length - 1 ? 'border-b border-black/10' : ''}`}
                >
                  <CheckIcon />
                  <span className="text-sm text-black">{item}</span>
                </div>
              ))}
            </div>
            <button
              className="mt-5 w-full bg-black text-white rounded-2xl py-4 text-base font-medium hover:bg-black/90 transition-colors"
              onClick={onGetStarted}
            >
              Get started
            </button>
          </div>
        </div>
      </div>

      {/* Bottom nav */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-black/10">
        <div className="flex items-center justify-around px-2 pt-2 pb-6">
          {NAV_ITEMS.map(({ label, icon: Icon, active }) => (
            <button
              key={label}
              className="flex flex-col items-center gap-1 flex-1 py-1"
            >
              <Icon active={active} />
              <span className={`text-[10px] ${active ? 'text-black font-medium' : 'text-gray-400'}`}>
                {label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
