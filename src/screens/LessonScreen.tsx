import { useLesson } from '../hooks/useLesson'
import { useAppStore } from '../store/useAppStore'
import { LessonHeader } from '../components/lesson/LessonHeader'
import { InfoCard } from '../components/lesson/InfoCard'
import { QuizCard } from '../components/lesson/QuizCard'
import { LevelUpScreen } from '../components/completion/LevelUpScreen'
import { CURRICULUM } from '../data/curriculum'
import { AuroraBackground } from '../components/ui/AuroraBackground'

interface LessonScreenProps {
  lessonId: string
  onClose: () => void
}

export function LessonScreen({ lessonId, onClose }: LessonScreenProps) {
  const lesson = CURRICULUM.find(l => l.id === lessonId)!
  const { hearts, xp, streak, loseHeart, resetHearts, completeLesson } = useAppStore()
  const { phase, currentCard, cardIndex, totalCards, progress, correctCount, advanceCard, handleCorrect, handleWrong } = useLesson(lesson)

  const quizCards = lesson.cards.filter(c => c.type === 'quiz')
  const xpPerQuestion = quizCards.length > 0 ? Math.floor(lesson.xpReward / quizCards.length) : 0

  function onWrongAnswer() {
    handleWrong()
    loseHeart()
  }

  function onLessonComplete() {
    const score = quizCards.length > 0
      ? Math.round((correctCount / quizCards.length) * 100)
      : 100
    completeLesson(lesson.id, score, lesson.xpReward)
    resetHearts()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto" style={{ background: '#030814' }}>
      <AuroraBackground />
      <div className="relative z-10 w-full max-w-[305px] px-3.5 pt-3.5 pb-8">

        {phase === 'card' ? (
          <>
            <LessonHeader progress={progress} hearts={hearts} onClose={onClose} />

            {/* Lesson chip */}
            <div className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 mb-2.5 text-[9.5px] font-heading font-bold uppercase tracking-wider" style={{ background: 'rgba(168,85,247,0.07)', border: '1px solid rgba(168,85,247,0.18)', color: '#C084FC' }}>
              <span className="w-[5px] h-[5px] rounded-full bg-purple-400 animate-pulse" />
              {lesson.category} · Lesson {lesson.stop}
            </div>

            {currentCard.type === 'info' ? (
              <InfoCard card={currentCard} lessonId={lesson.id} onContinue={advanceCard} />
            ) : (
              <QuizCard
                card={currentCard}
                questionNumber={cardIndex + 1}
                totalQuestions={totalCards}
                xpPerQuestion={xpPerQuestion}
                onCorrect={() => { handleCorrect(); setTimeout(advanceCard, 1500) }}
                onWrong={() => { onWrongAnswer(); setTimeout(advanceCard, 1800) }}
              />
            )}
          </>
        ) : (
          <LevelUpScreen
            lessonTitle={lesson.title}
            xpEarned={lesson.xpReward}
            totalXP={xp}
            streak={streak}
            onContinue={() => { onLessonComplete(); onClose() }}
          />
        )}
      </div>
    </div>
  )
}
