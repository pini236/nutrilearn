export type StopIcon = 'flame' | 'scale' | 'molecule' | 'dumbbell' | 'drop' | 'avocado' | 'plate'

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
  stop: number
  title: string
  category: string
  icon: StopIcon
  xpReward: number
  cards: LessonCard[]
}
