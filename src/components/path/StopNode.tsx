import type { StopIcon, LessonStatus } from '../../types'

interface StopNodeProps {
  stop: number
  icon: StopIcon
  status: LessonStatus
  onClick?: () => void
}

const ICONS: Record<StopIcon, React.ReactElement> = {
  flame: (
    <svg width="22" height="24" viewBox="0 0 22 26" fill="none">
      <path d="M11 2C11 2 15 7.5 15 12C15 15 13.3 17 11 17C8.7 17 7 15 7 12C7 7.5 11 2 11 2Z" fill="white" opacity="0.95" />
      <path d="M11 17C8.8 17 7 15.3 7 13C7 11.5 8 10 8 10C8 10 8.5 12 10.5 13.2C10.5 11.8 10.5 9.5 10.5 9.5C10.5 9.5 15.5 12 15.5 14.5C15.5 16.2 14 17 13 17" fill="rgba(255,255,255,0.38)" />
    </svg>
  ),
  scale: (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <line x1="11" y1="2.5" x2="11" y2="19.5" stroke="white" strokeWidth="1.7" strokeLinecap="round" opacity="0.9" />
      <line x1="3.5" y1="9" x2="18.5" y2="9" stroke="white" strokeWidth="1.7" strokeLinecap="round" opacity="0.9" />
      <circle cx="3.5" cy="6.2" r="3" fill="rgba(255,255,255,0.18)" stroke="white" strokeWidth="1.4" />
      <circle cx="18.5" cy="6.2" r="3" fill="rgba(255,255,255,0.18)" stroke="white" strokeWidth="1.4" />
      <line x1="7" y1="19.5" x2="15" y2="19.5" stroke="white" strokeWidth="1.7" strokeLinecap="round" opacity="0.7" />
    </svg>
  ),
  molecule: (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <circle cx="6.5" cy="11" r="4" fill="rgba(255,255,255,0.17)" stroke="white" strokeWidth="1.2" />
      <circle cx="15.5" cy="11" r="4" fill="rgba(255,255,255,0.17)" stroke="white" strokeWidth="1.2" />
      <circle cx="11" cy="5" r="4" fill="rgba(255,255,255,0.17)" stroke="white" strokeWidth="1.2" />
      <line x1="8.8" y1="8.2" x2="9.8" y2="9.2" stroke="rgba(255,255,255,0.42)" strokeWidth="0.9" />
      <line x1="13.2" y1="8.2" x2="12.2" y2="9.2" stroke="rgba(255,255,255,0.42)" strokeWidth="0.9" />
      <line x1="8.5" y1="12" x2="13.5" y2="12" stroke="rgba(255,255,255,0.42)" strokeWidth="0.9" />
    </svg>
  ),
  dumbbell: (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <rect x="1" y="8.5" width="3.5" height="5" rx="1.2" fill="rgba(255,255,255,0.6)" />
      <rect x="17.5" y="8.5" width="3.5" height="5" rx="1.2" fill="rgba(255,255,255,0.6)" />
      <rect x="4" y="7" width="2.2" height="8" rx="0.8" fill="rgba(255,255,255,0.6)" />
      <rect x="15.8" y="7" width="2.2" height="8" rx="0.8" fill="rgba(255,255,255,0.6)" />
      <line x1="6.2" y1="11" x2="15.8" y2="11" stroke="white" strokeWidth="2.3" strokeLinecap="round" />
    </svg>
  ),
  drop: (
    <svg width="20" height="24" viewBox="0 0 20 26" fill="none">
      <path d="M10 2C10 2 2 11 2 17C2 21.4 5.6 25 10 25C14.4 25 18 21.4 18 17C18 11 10 2 10 2Z" fill="rgba(255,255,255,0.9)" />
      <path d="M6 17C6 14 7.5 12 9 11" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  avocado: (
    <svg width="20" height="24" viewBox="0 0 20 26" fill="none">
      <ellipse cx="10" cy="15" rx="8" ry="10" fill="rgba(255,255,255,0.85)" />
      <ellipse cx="10" cy="16" rx="4" ry="5" fill="rgba(255,255,255,0.3)" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
      <path d="M10 5C10 5 11 2 13 1" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  plate: (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <circle cx="11" cy="11" r="9" stroke="white" strokeWidth="1.5" opacity="0.9" />
      <circle cx="11" cy="11" r="6" stroke="white" strokeWidth="1" opacity="0.5" />
      <line x1="7" y1="8" x2="15" y2="8" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
      <line x1="7" y1="11" x2="13" y2="11" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
      <line x1="7" y1="14" x2="11" y2="14" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
    </svg>
  ),
}

export function StopNode({ stop, icon, status, onClick }: StopNodeProps) {
  const isInteractive = status === 'active'

  const nodeStyle: React.CSSProperties =
    status === 'done'
      ? { background: 'linear-gradient(145deg,#16A34A,#22C55E)', boxShadow: '0 0 0 2px rgba(34,197,94,.15), 0 0 20px rgba(34,197,94,.4)' }
      : status === 'active'
      ? { background: 'linear-gradient(145deg,#6D28D9,#A855F7)', boxShadow: '0 0 0 3px rgba(168,85,247,.15), 0 0 24px rgba(168,85,247,.5)' }
      : { background: 'rgba(255,255,255,0.03)', border: '1.5px solid rgba(255,255,255,0.07)', opacity: 0.35 }

  return (
    <div
      onClick={isInteractive ? onClick : undefined}
      className={`relative flex-shrink-0 flex items-center justify-center rounded-full ${isInteractive ? 'cursor-pointer' : 'cursor-default'}`}
      style={{ width: 52, height: 52, zIndex: 35, ...nodeStyle }}
    >
      {/* Stop number */}
      <span
        className="absolute top-0.5 left-1/2 -translate-x-1/2 font-heading text-[7px] font-bold tracking-wide rounded-full px-1 py-[1px]"
        style={{ color: 'rgba(255,255,255,0.5)', background: 'rgba(0,0,0,0.5)' }}
      >
        {String(stop).padStart(2, '0')}
      </span>

      {/* Beacon rings for active */}
      {status === 'active' && (
        <>
          <div className="absolute rounded-full animate-ping" style={{ inset: -7, border: '1.5px solid rgba(168,85,247,0.4)', animationDuration: '2.4s' }} />
          <div className="absolute rounded-full animate-ping" style={{ inset: -16, border: '1.5px solid rgba(168,85,247,0.2)', animationDuration: '2.4s', animationDelay: '0.8s' }} />
        </>
      )}

      {/* Icon */}
      <div className="relative z-10">{ICONS[icon]}</div>

      {/* Check badge for done */}
      {status === 'done' && (
        <div
          className="absolute bottom-0 right-0 flex items-center justify-center rounded-full"
          style={{ width: 16, height: 16, background: 'linear-gradient(135deg,#065F46,#059669)', border: '2px solid #030814', boxShadow: '0 0 8px rgba(5,150,105,0.55)' }}
        >
          <svg width="7" height="7" viewBox="0 0 24 24" fill="none">
            <path d="M20 6L9 17l-5-5" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )}
    </div>
  )
}
