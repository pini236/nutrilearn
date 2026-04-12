import { PathRoad } from './PathRoad'
import { StopNode } from './StopNode'
import { StopLabel } from './StopLabel'
import { CURRICULUM } from '../../data/curriculum'
import type { LessonState } from '../../types'

interface LearningPathProps {
  lessons: Record<string, LessonState>
  onStartLesson: (lessonId: string) => void
}

export function LearningPath({ lessons, onStartLesson }: LearningPathProps) {
  const activeStop = CURRICULUM.findIndex(l => lessons[l.id]?.status === 'active') + 1

  // Rows: 64px tall, 40px gaps. Row tops: 0, 104, 208, 312
  const ROW_TOP = [0, 104, 208, 312]

  // Alternating: stops 1,3 are RIGHT; stops 2,4 are LEFT
  const isRight = (stop: number) => stop % 2 === 1

  // Show only first 4 stops
  const visible = CURRICULUM.slice(0, 4)

  return (
    <div className="relative" style={{ width: 279, height: 380 }}>
      <PathRoad activeStop={activeStop} />

      {visible.map((lesson, i) => {
        const state = lessons[lesson.id] ?? { status: 'locked' as const }
        const top = ROW_TOP[i]
        const right = isRight(lesson.stop)

        return (
          <div
            key={lesson.id}
            className="absolute flex items-center"
            style={{
              top,
              width: '100%',
              height: 64,
              flexDirection: right ? 'row-reverse' : 'row',
              paddingLeft: right ? 0 : 8,
              paddingRight: right ? 8 : 0,
              zIndex: 30,
            }}
          >
            <StopLabel
              stop={lesson.stop}
              category={lesson.category}
              title={lesson.title}
              status={state.status}
              side={right ? 'right' : 'left'}
            />
            <div style={{ width: 8, flexShrink: 0 }} />
            <StopNode
              stop={lesson.stop}
              icon={lesson.icon}
              status={state.status}
              onClick={() => state.status === 'active' && onStartLesson(lesson.id)}
            />
          </div>
        )
      })}
    </div>
  )
}
