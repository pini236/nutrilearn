import { useEffect, useState } from 'react'

interface CalorieRingProps {
  calorieGoal: number
  xp: number
  xpToNext: number
  level: number
}

export function CalorieRing({ calorieGoal, xp, xpToNext, level }: CalorieRingProps) {
  const [animated, setAnimated] = useState(false)
  useEffect(() => { setTimeout(() => setAnimated(true), 300) }, [])

  const outerR = 37
  const innerR = 28
  const outerCirc = 2 * Math.PI * outerR  // ~232
  const innerCirc = 2 * Math.PI * innerR  // ~176

  // Outer ring: XP progress toward next level
  const xpFraction = xpToNext > 0 ? Math.min(xp / xpToNext, 1) : 1
  const outerOffset = animated ? outerCirc * (1 - xpFraction) : outerCirc

  // Inner ring: static 70% as placeholder for calorie progress
  const innerOffset = animated ? innerCirc * 0.3 : innerCirc

  return (
    <div className="relative w-[78px] h-[78px] flex-shrink-0">
      <svg viewBox="0 0 78 78" fill="none" className="w-full h-full">
        <defs>
          <linearGradient id="outerGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#16A34A" />
            <stop offset="100%" stopColor="#4ADE80" />
          </linearGradient>
          <linearGradient id="innerGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6D28D9" />
            <stop offset="100%" stopColor="#C084FC" />
          </linearGradient>
        </defs>
        <circle cx="39" cy="39" r={outerR} stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
        <circle
          cx="39" cy="39" r={outerR} fill="none"
          stroke="url(#outerGrad)" strokeWidth="6" strokeLinecap="round"
          strokeDasharray={outerCirc}
          strokeDashoffset={outerOffset}
          transform="rotate(-90 39 39)"
          style={{ transition: 'stroke-dashoffset 1.5s cubic-bezier(0.22,0.68,0,1.2) 0.3s' }}
        />
        <circle cx="39" cy="39" r={innerR} stroke="rgba(255,255,255,0.04)" strokeWidth="4.5" />
        <circle
          cx="39" cy="39" r={innerR} fill="none"
          stroke="url(#innerGrad)" strokeWidth="4.5" strokeLinecap="round"
          strokeDasharray={innerCirc}
          strokeDashoffset={innerOffset}
          transform="rotate(-90 39 39)"
          style={{ transition: 'stroke-dashoffset 1.5s cubic-bezier(0.22,0.68,0,1.2) 0.5s', opacity: 0.45 }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[8px] font-heading font-semibold uppercase tracking-wide text-white/30">kcal goal</span>
        <span className="font-heading text-base font-bold tracking-tight leading-none text-white">
          {calorieGoal.toLocaleString()}
        </span>
        <span className="text-[8.5px] font-bold text-go mt-0.5">Level {level}</span>
      </div>
    </div>
  )
}
