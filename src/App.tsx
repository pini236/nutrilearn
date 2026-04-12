import { useState } from 'react'
import { Dashboard } from './screens/Dashboard'

export default function App() {
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null)

  return (
    <>
      <Dashboard onStartLesson={(id) => setActiveLessonId(id)} />
      {/* LessonScreen mounts here in Task 10 */}
      {activeLessonId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink">
          <p className="text-white/50 font-heading">Lesson coming in Task 10...</p>
          <button onClick={() => setActiveLessonId(null)} className="ml-4 text-go underline">Close</button>
        </div>
      )}
    </>
  )
}
