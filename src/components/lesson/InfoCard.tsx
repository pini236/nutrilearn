import type { InfoCard as InfoCardType } from '../../types'
import { MacroIllustration } from './MacroIllustration'

interface InfoCardProps {
  card: InfoCardType
  lessonId: string
  onContinue: () => void
}

export function InfoCard({ card, lessonId, onContinue }: InfoCardProps) {
  const showIllustration = lessonId === 'macros-intro'

  return (
    <div className="flex flex-col">
      <h2 className="font-heading text-xl font-bold tracking-tight leading-tight mb-2.5 text-white">
        {card.heading}
      </h2>

      {showIllustration && <MacroIllustration />}

      <p className="text-[13px] leading-relaxed mb-3" style={{ color: 'rgba(248,250,252,0.7)' }}>
        {card.body}
      </p>

      {card.insight && (
        <div
          className="flex items-start gap-2 rounded-[10px] p-3 mb-4 text-[11.5px] leading-relaxed"
          style={{ background: 'rgba(168,85,247,0.05)', border: '1px solid rgba(168,85,247,0.15)' }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="flex-shrink-0 mt-0.5">
            <circle cx="12" cy="12" r="10" stroke="#A855F7" strokeWidth="2" />
            <path d="M12 8v4M12 16h.01" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span style={{ color: 'rgba(248,250,252,0.65)' }}>{card.insight}</span>
        </div>
      )}

      <button
        onClick={onContinue}
        className="w-full py-3 rounded-xl font-heading text-sm font-bold text-white relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg,#16A34A,#22C55E)',
          boxShadow: '0 8px 24px rgba(34,197,94,0.3)',
        }}
      >
        Continue →
      </button>
    </div>
  )
}
