// src/types/index.ts

export type LessonStatus = 'locked' | 'active' | 'done'

export type StopIcon =
  | 'flame' | 'scale' | 'molecule'
  | 'dumbbell' | 'drop' | 'avocado' | 'plate'

export interface InfoCard {
  type: 'info'
  heading: string
  body: string
  insight?: string
}

export interface QuizCard {
  type: 'quiz'
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export type LessonCard = InfoCard | QuizCard

export interface Lesson {
  id: string
  stop: number        // 1–7
  title: string
  category: string
  icon: StopIcon
  xpReward: number
  cards: LessonCard[]
}

export interface LessonState {
  status: LessonStatus
  score?: number        // 0–100
  completedAt?: string  // ISO date string
}

export interface MacroTargets {
  protein: number  // grams
  carbs: number
  fat: number
}

export interface AppState {
  // Gamification
  streak: number
  lastActiveDate: string   // ISO date, e.g. '2026-04-09'
  xp: number
  level: number
  hearts: number
  dailyLessonsCompleted: number
  // Goals (user-configured)
  calorieGoal: number
  macroTargets: MacroTargets
  // Lesson progress
  lessons: Record<string, LessonState>
}

export interface AppActions {
  completeLesson: (lessonId: string, score: number, xpEarned: number) => void
  loseHeart: () => void
  resetHearts: () => void
  updateGoals: (calorieGoal: number, macroTargets: MacroTargets) => void
  checkAndUpdateStreak: () => void
}
