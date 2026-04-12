import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AppState, AppActions, LessonState, MacroTargets } from '../types'
import { CURRICULUM } from '../data/curriculum'
import { getLevelFromXP } from '../lib/xp'

function buildInitialLessons(): Record<string, LessonState> {
  const lessons: Record<string, LessonState> = {}
  CURRICULUM.forEach((lesson, i) => {
    lessons[lesson.id] = { status: i === 0 ? 'active' : 'locked' }
  })
  return lessons
}

const INITIAL_STATE: AppState = {
  streak: 0,
  lastActiveDate: '',
  xp: 0,
  level: 1,
  hearts: 5,
  dailyLessonsCompleted: 0,
  calorieGoal: 2200,
  macroTargets: { protein: 165, carbs: 220, fat: 73 },
  lessons: buildInitialLessons(),
}

type Store = AppState & AppActions & { getInitialState: () => AppState }

export const useAppStore = create<Store>()(
  persist(
    (set, get) => ({
      ...INITIAL_STATE,

      getInitialState: () => INITIAL_STATE,

      completeLesson: (lessonId: string, score: number, xpEarned: number) => {
        const state = get()
        const sortedLessons = [...CURRICULUM].sort((a, b) => a.stop - b.stop)
        const currentIdx = sortedLessons.findIndex(l => l.id === lessonId)
        const nextLesson = sortedLessons[currentIdx + 1]

        const updatedLessons = {
          ...state.lessons,
          [lessonId]: {
            status: 'done' as const,
            score,
            completedAt: new Date().toISOString(),
          },
          ...(nextLesson && state.lessons[nextLesson.id]?.status === 'locked'
            ? { [nextLesson.id]: { status: 'active' as const } }
            : {}),
        }

        const newXP = state.xp + xpEarned
        const newLevel = getLevelFromXP(newXP)

        set({
          lessons: updatedLessons,
          xp: newXP,
          level: newLevel,
          dailyLessonsCompleted: state.dailyLessonsCompleted + 1,
        })
      },

      loseHeart: () =>
        set(s => ({ hearts: Math.max(0, s.hearts - 1) })),

      resetHearts: () => set({ hearts: 5 }),

      updateGoals: (calorieGoal: number, macroTargets: MacroTargets) =>
        set({ calorieGoal, macroTargets }),

      checkAndUpdateStreak: () => {
        const today = new Date().toISOString().split('T')[0]
        const state = get()
        if (state.lastActiveDate === today) return

        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]
        const newStreak = state.lastActiveDate === yesterday ? state.streak + 1 : 1

        set({ streak: newStreak, lastActiveDate: today, dailyLessonsCompleted: 0 })
      },
    }),
    {
      name: 'nutrilearn-progress',
    }
  )
)
