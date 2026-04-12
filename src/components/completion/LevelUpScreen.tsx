import { useEffect, useState } from 'react'
import { getLevelFromXP, getLevelLabel, getXPToNextLevel } from '../../lib/xp'

interface LevelUpScreenProps {
  lessonTitle: string
  xpEarned: number
  totalXP: number
  streak: number
  onContinue: () => void
}

export function LevelUpScreen({ lessonTitle, xpEarned, totalXP, streak, onContinue }: LevelUpScreenProps) {
  const [animated, setAnimated] = useState(false)
  useEffect(() => { setTimeout(() => setAnimated(true), 100) }, [])

  const level = getLevelFromXP(totalXP)
  const { current, needed } = getXPToNextLevel(totalXP)
  const label = getLevelLabel(level)

  return (
    <div
      className="flex flex-col items-center px-5 py-4"
      style={{ background: 'radial-gradient(ellipse at 50% 20%, rgba(168,85,247,0.12) 0%, transparent 70%)' }}
    >
      {/* Confetti SVG */}
      <svg width="100%" height="100" viewBox="0 0 279 100" style={{ position: 'absolute', top: 60, left: 0, pointerEvents: 'none' }}>
        {[
          { x: 50, color: '#22C55E', dur: '2.5s', begin: '0s' },
          { x: 180, color: '#A855F7', dur: '3s', begin: '0.5s' },
          { x: 100, color: '#F59E0B', dur: '2.2s', begin: '1s' },
          { x: 220, color: '#3B82F6', dur: '2.8s', begin: '0.3s' },
        ].map((c, i) => (
          <rect key={i} x={c.x} y="0" width="5" height="5" rx="1" fill={c.color} opacity="0.7">
            <animate attributeName="y" values="0;100" dur={c.dur} repeatCount="indefinite" begin={c.begin} />
            <animate attributeName="opacity" values="0.7;0" dur={c.dur} repeatCount="indefinite" begin={c.begin} />
          </rect>
        ))}
      </svg>

      {/* Trophy */}
      <div
        className="flex items-center justify-center mb-3"
        style={{
          width: 70, height: 70, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(245,158,11,0.2), transparent 70%)',
          fontSize: 40,
          filter: 'drop-shadow(0 0 20px rgba(245,158,11,0.5))',
        }}
      >
        🏆
      </div>

      <h2
        className="font-heading text-2xl font-bold tracking-tight mb-1"
        style={{ background: 'linear-gradient(135deg,#FCD34D,#F59E0B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
      >
        Lesson Complete!
      </h2>
      <p className="text-sm mb-5" style={{ color: 'rgba(248,250,252,0.5)' }}>You finished &ldquo;{lessonTitle}&rdquo;</p>

      {/* XP burst */}
      <div className="flex items-center gap-2 mb-5">
        <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-heading text-sm font-bold" style={{ background: 'rgba(168,85,247,0.12)', border: '1px solid rgba(168,85,247,0.3)', color: '#C084FC' }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="#C084FC"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
          +{xpEarned} XP
        </div>
        <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-heading text-sm font-bold" style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.28)', color: '#FCD34D' }}>
          🔥 {streak} days
        </div>
      </div>

      {/* Level progress */}
      <div className="w-full rounded-xl p-3 mb-5" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
        <div className="flex justify-between items-center mb-2">
          <span className="text-[11px] font-bold text-white/55">Level {level} — {label}</span>
          <span className="font-heading text-[11px] font-bold" style={{ color: '#C084FC' }}>{current} / {needed} XP</span>
        </div>
        <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
          <div
            className="h-full rounded-full"
            style={{
              background: 'linear-gradient(90deg,#7C3AED,#A855F7,#22C55E)',
              boxShadow: '0 0 12px rgba(168,85,247,0.4)',
              width: animated ? `${Math.round((current / needed) * 100)}%` : '0%',
              transition: 'width 1.2s ease-out 0.8s',
            }}
          />
        </div>
      </div>

      <button
        onClick={onContinue}
        className="w-full py-3 rounded-xl font-heading text-sm font-bold text-white relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg,#16A34A,#22C55E)', boxShadow: '0 8px 24px rgba(34,197,94,0.3)' }}
      >
        Continue Learning →
      </button>
    </div>
  )
}
