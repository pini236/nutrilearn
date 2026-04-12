import type { LessonStatus } from '../../types'

interface StopLabelProps {
  stop: number
  category: string
  title: string
  status: LessonStatus
  side: 'left' | 'right'
}

export function StopLabel({ stop, category, title, status, side }: StopLabelProps) {
  const bgStyle: React.CSSProperties =
    status === 'done'
      ? { background: 'rgba(8,18,12,0.97)', border: '1px solid rgba(34,197,94,0.28)' }
      : status === 'active'
      ? { background: 'rgba(12,6,28,0.97)', border: '1px solid rgba(168,85,247,0.38)', boxShadow: '0 0 16px rgba(168,85,247,0.1)' }
      : { background: 'rgba(8,10,18,0.97)', border: '1px solid rgba(255,255,255,0.08)', opacity: 0.5 }

  const catColor =
    status === 'done' ? 'rgba(34,197,94,0.65)' :
    status === 'active' ? 'rgba(168,85,247,0.7)' : 'rgba(248,250,252,0.28)'

  const arrowColor =
    status === 'done' ? 'rgba(34,197,94,0.28)' :
    status === 'active' ? 'rgba(168,85,247,0.38)' : 'rgba(255,255,255,0.08)'

  const arrowStyle: React.CSSProperties = side === 'right'
    ? { right: -8, top: '50%', transform: 'translateY(-50%)', borderLeftColor: arrowColor }
    : { left: -8, top: '50%', transform: 'translateY(-50%)', borderRightColor: arrowColor }

  const badgeStyle: React.CSSProperties =
    status === 'done'
      ? { background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.25)', color: '#22C55E' }
      : status === 'active'
      ? { background: 'rgba(168,85,247,0.12)', border: '1px solid rgba(168,85,247,0.3)', color: '#A855F7' }
      : { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(248,250,252,0.28)' }

  return (
    <div className="relative rounded-xl px-2.5 py-2 flex-shrink-0" style={{ maxWidth: 152, zIndex: 32, ...bgStyle }}>
      {/* Arrow notch toward node */}
      <div className="absolute border-[5px] border-transparent" style={arrowStyle} />

      {/* You are here strip */}
      {status === 'active' && (
        <div className="flex items-center gap-1 mb-1.5 text-[7.5px] font-heading font-bold uppercase tracking-wider" style={{ color: 'rgba(168,85,247,0.9)' }}>
          <svg width="8" height="10" viewBox="0 0 10 13" fill="none">
            <path d="M5 0C2.2 0 0 2.2 0 5C0 8.75 5 13 5 13S10 8.75 10 5C10 2.2 7.8 0 5 0Z" fill="#A855F7" />
            <circle cx="5" cy="5" r="2" fill="white" />
          </svg>
          You are here
        </div>
      )}

      <div className="flex items-center gap-1 mb-1 text-[7.5px] font-heading font-bold uppercase tracking-wide" style={{ color: catColor }}>
        {status === 'done' && (
          <svg width="7" height="7" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        )}
        Stop {String(stop).padStart(2, '0')} · {category}
      </div>

      <div className="text-[12px] font-bold leading-tight mb-1.5" style={{ color: status === 'active' ? '#F8FAFC' : 'rgba(248,250,252,0.75)' }}>
        {title}
      </div>

      <div className="inline-flex items-center gap-1 text-[8px] font-heading font-bold tracking-wide px-2 py-0.5 rounded-full" style={badgeStyle}>
        {status === 'done' && (
          <svg width="7" height="7" viewBox="0 0 24 24" fill="none">
            <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        )}
        {status === 'done' ? 'Cleared' : status === 'active' ? '▶ In Progress' : 'Locked'}
      </div>
    </div>
  )
}
