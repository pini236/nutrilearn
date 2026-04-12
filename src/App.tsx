import { useState, useEffect } from 'react'
import { Dashboard } from './screens/Dashboard'
import { LessonScreen } from './screens/LessonScreen'
import { useAppStore } from './store/useAppStore'

export default function App() {
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null)
  const checkAndUpdateStreak = useAppStore(s => s.checkAndUpdateStreak)

  useEffect(() => {
    checkAndUpdateStreak()
  }, [checkAndUpdateStreak])

  return (
    <>
      <Dashboard onStartLesson={setActiveLessonId} />
      {activeLessonId && (
        <LessonScreen
          lessonId={activeLessonId}
          onClose={() => setActiveLessonId(null)}
        />
      )}
    </>
  )
}
