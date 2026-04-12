import { useState } from 'react'
import type { Lesson, LessonCard } from '../types'

type LessonPhase = 'card' | 'complete'

interface UseLessonReturn {
  phase: LessonPhase
  currentCard: LessonCard
  cardIndex: number
  totalCards: number
  progress: number
  correctCount: number
  advanceCard: () => void
  handleCorrect: () => void
  handleWrong: () => void
}

export function useLesson(lesson: Lesson): UseLessonReturn {
  const [cardIndex, setCardIndex] = useState(0)
  const [phase, setPhase] = useState<LessonPhase>('card')
  const [correctCount, setCorrectCount] = useState(0)

  const totalCards = lesson.cards.length

  function advanceCard() {
    if (cardIndex + 1 >= totalCards) {
      setPhase('complete')
    } else {
      setCardIndex(i => i + 1)
    }
  }

  function handleCorrect() {
    setCorrectCount(c => c + 1)
  }

  function handleWrong() {
    // hearts deducted externally
  }

  return {
    phase,
    currentCard: lesson.cards[cardIndex],
    cardIndex,
    totalCards,
    progress: (cardIndex + 1) / totalCards,
    correctCount,
    advanceCard,
    handleCorrect,
    handleWrong,
  }
}
