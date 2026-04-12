interface LessonHeaderProps {
  progress: number    // 0–1
  hearts: number
  onClose: () => void
}

export function LessonHeader({ progress, hearts, onClose }: LessonHeaderProps) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <button
        onClick={onClose}
        className="flex-shrink-0 flex items-center justify-center rounded-[9px]"
        style={{ width: 28, height: 28, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
      >
        <svg width="9" height="9" viewBox="0 0 24 24" fill="none">
          <path d="M18 6L6 18M6 6l12 12" stroke="rgba(248,250,252,0.4)" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </button>

      <div className="flex-1 h-[5px] rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <div
          className="h-full rounded-full"
          style={{
            width: `${Math.round(progress * 100)}%`,
            background: 'linear-gradient(90deg, #6D28D9, #A855F7)',
            boxShadow: '0 0 8px rgba(168,85,247,0.5)',
            transition: 'width 0.4s ease-out',
          }}
        />
      </div>

      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill={i < hearts ? '#EF4444' : 'none'} stroke="#EF4444" strokeWidth={i < hearts ? 0 : 2}>
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
          </svg>
        ))}
      </div>
    </div>
  )
}
