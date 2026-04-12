import { useAppStore } from '../store/useAppStore'
import { AuroraBackground } from '../components/ui/AuroraBackground'
import { Pill } from '../components/ui/Pill'
import { CalorieRing } from '../components/ui/CalorieRing'
import { MacroBar } from '../components/ui/MacroBar'
import { LearningPath } from '../components/path/LearningPath'
import { getXPToNextLevel, getLevelFromXP } from '../lib/xp'

interface DashboardProps {
  onStartLesson: (lessonId: string) => void
}

export function Dashboard({ onStartLesson }: DashboardProps) {
  const { streak, xp, calorieGoal, macroTargets, lessons } = useAppStore()
  const { current: xpCurrent, needed: xpNeeded } = getXPToNextLevel(xp)
  const level = getLevelFromXP(xp)

  const completedLessons = Object.values(lessons).filter(l => l.status === 'done').length
  const totalLessons = Object.keys(lessons).length

  return (
    <div className="min-h-screen flex flex-col items-center" style={{ background: '#030814' }}>
      <AuroraBackground />

      <div className="relative z-10 w-full max-w-[305px] px-3.5 pt-3.5 pb-4">
        {/* Status bar mock */}
        <div className="flex items-center justify-between mb-3">
          <span className="font-heading text-xs font-bold tracking-wide">9:41</span>
          <div className="flex items-center gap-1 opacity-60">
            <svg width="14" height="10" viewBox="0 0 14 10" fill="white">
              <rect x="0" y="4" width="2.5" height="6" rx=".5"/>
              <rect x="3.5" y="2.5" width="2.5" height="7.5" rx=".5"/>
              <rect x="7" y="1" width="2.5" height="9" rx=".5"/>
              <rect x="10.5" y="0" width="2.5" height="10" rx=".5"/>
            </svg>
          </div>
        </div>

        {/* Top pills */}
        <div className="flex items-center justify-between mb-3">
          <Pill
            variant="fire"
            icon={<svg width="10" height="12" viewBox="0 0 10 13" fill="none"><path d="M5 0C5 0 8 4.2 8 7C8 9 6.7 10 5 10C3.3 10 2 9 2 7C2 4.2 5 0 5 0Z" fill="#FCD34D"/></svg>}
            label={`${streak} day streak`}
          />
          <Pill
            variant="xp"
            icon={<svg width="11" height="11" viewBox="0 0 24 24" fill="#C084FC"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>}
            label={`${xp} XP`}
          />
        </div>

        {/* Calorie ring + macros */}
        <div
          className="flex items-center gap-2.5 p-2.5 rounded-2xl mb-3"
          style={{ background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <CalorieRing calorieGoal={calorieGoal} xp={xpCurrent} xpToNext={xpNeeded} level={level} />
          <div className="flex-1 flex flex-col gap-1.5">
            <MacroBar label="Protein" grams={macroTargets.protein} fraction={0.72} dotColor="#22C55E" />
            <MacroBar label="Carbs"   grams={macroTargets.carbs}   fraction={0.55} dotColor="#3B82F6" />
            <MacroBar label="Fat"     grams={macroTargets.fat}     fraction={0.40} dotColor="#F59E0B" />
          </div>
        </div>

        {/* Path header */}
        <div className="flex items-center mb-2">
          <div className="flex items-center gap-1.5 text-[10px] font-heading font-bold uppercase tracking-wider text-white/30">
            <div className="w-[2px] h-[10px] rounded bg-gradient-to-b from-go to-pulse" />
            Your Path
          </div>
          <div className="ml-auto text-[10px] font-heading font-bold text-white/30">
            <span className="text-go font-bold">{completedLessons}</span>
            {' / '}{totalLessons} stops
          </div>
        </div>

        <LearningPath lessons={lessons} onStartLesson={onStartLesson} />

        {/* Bottom nav */}
        <div className="flex justify-around pt-2.5 mt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          {[
            { label: 'Home', active: true, icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="rgba(34,197,94,0.07)"/></svg> },
            { label: 'Topics', active: false, icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2"/><rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2"/><rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2"/><rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2"/></svg> },
            { label: 'Stats', active: false, icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M18 20V10M12 20V4M6 20v-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg> },
            { label: 'Profile', active: false, icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2"/><path d="M4 20c0-4 3.58-7 8-7s8 3 8 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg> },
          ].map(item => (
            <div
              key={item.label}
              className="flex flex-col items-center gap-0.5 text-[9px] font-semibold px-1.5 py-0.5 rounded-md"
              style={{ color: item.active ? '#22C55E' : 'rgba(248,250,252,0.28)', background: item.active ? 'rgba(34,197,94,0.07)' : 'transparent' }}
            >
              {item.icon}
              {item.label}
              {item.active && <div className="w-[3px] h-[3px] rounded-full bg-go mt-0.5" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
