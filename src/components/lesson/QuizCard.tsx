import { useState } from 'react'
import type { QuizCard as QuizCardType } from '../../types'

interface QuizCardProps {
  card: QuizCardType
  questionNumber: number
  totalQuestions: number
  xpPerQuestion: number
  onCorrect: () => void
  onWrong: () => void
}

export function QuizCard({ card, questionNumber, totalQuestions, xpPerQuestion, onCorrect, onWrong }: QuizCardProps) {
  const [selected, setSelected] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)

  function handleSelect(idx: number) {
    if (revealed) return
    setSelected(idx)
    setRevealed(true)
    if (idx === card.correctIndex) {
      onCorrect()
    } else {
      onWrong()
    }
  }

  function optionStyle(idx: number): React.CSSProperties {
    if (!revealed) return { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }
    if (idx === card.correctIndex) return { background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.35)' }
    if (idx === selected) return { background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.3)' }
    return { background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', opacity: 0.5 }
  }

  return (
    <div className="flex flex-col">
      {/* Question meta */}
      <div className="flex items-center justify-between mb-3">
        <span className="font-heading text-[11px] font-bold uppercase tracking-wide text-white/30">
          Question {questionNumber} / {totalQuestions}
        </span>
        {revealed && selected === card.correctIndex && (
          <span
            className="inline-flex items-center gap-1 font-heading text-[11px] font-bold px-2 py-1 rounded-full"
            style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.25)', color: '#FCD34D' }}
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="#F59E0B"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
            +{xpPerQuestion} XP
          </span>
        )}
      </div>

      {/* Question */}
      <h3 className="font-heading text-base font-bold tracking-tight leading-snug mb-4 text-white">
        {card.question}
      </h3>

      {/* Options */}
      <div className="flex flex-col gap-1.5 mb-3">
        {card.options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => handleSelect(idx)}
            className="flex items-center gap-2 px-3 py-2.5 rounded-[11px] text-left transition-all"
            style={{
              ...optionStyle(idx),
              color: revealed && idx === card.correctIndex ? '#22C55E' : revealed && idx === selected ? '#FCA5A5' : 'rgba(248,250,252,0.7)',
            }}
          >
            <span
              className="flex-shrink-0 flex items-center justify-center rounded-[7px] w-[22px] h-[22px] font-heading text-[10px] font-bold"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(248,250,252,0.4)' }}
            >
              {String.fromCharCode(65 + idx)}
            </span>
            <span className="text-[12.5px] font-semibold">{option}</span>
            {revealed && idx === card.correctIndex && (
              <svg className="ml-auto flex-shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" fill="rgba(34,197,94,0.18)" />
                <path d="M8 12l3 3 5-6" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </button>
        ))}
      </div>

      {/* Feedback */}
      {revealed && (
        <div
          className="flex gap-2 items-start rounded-[10px] p-3 mb-3"
          style={{
            background: selected === card.correctIndex ? 'rgba(34,197,94,0.05)' : 'rgba(239,68,68,0.05)',
            border: `1px solid ${selected === card.correctIndex ? 'rgba(34,197,94,0.22)' : 'rgba(239,68,68,0.22)'}`,
          }}
        >
          <div
            className="flex-shrink-0 flex items-center justify-center rounded-full w-[26px] h-[26px]"
            style={{ background: selected === card.correctIndex ? 'linear-gradient(135deg,#16A34A,#22C55E)' : 'linear-gradient(135deg,#B91C1C,#EF4444)' }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              {selected === card.correctIndex
                ? <path d="M20 6L9 17l-5-5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                : <path d="M18 6L6 18M6 6l12 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" />}
            </svg>
          </div>
          <div>
            <p className="text-[11px] font-bold mb-0.5" style={{ color: selected === card.correctIndex ? '#22C55E' : '#FCA5A5' }}>
              {selected === card.correctIndex ? 'Correct!' : 'Not quite.'}
            </p>
            <p className="text-[11px] leading-relaxed" style={{ color: selected === card.correctIndex ? 'rgba(34,197,94,0.7)' : 'rgba(252,165,165,0.7)' }}>
              {card.explanation}
            </p>
          </div>
        </div>
      )}

      {/* Next button - only shown after answer */}
      {revealed && (
        <button
          onClick={selected === card.correctIndex ? onCorrect : onWrong}
          className="w-full py-3 rounded-xl font-heading text-sm font-bold text-white"
          style={{ background: 'linear-gradient(135deg,#16A34A,#22C55E)', boxShadow: '0 6px 20px rgba(34,197,94,0.28)' }}
        >
          Next Question →
        </button>
      )}
    </div>
  )
}
