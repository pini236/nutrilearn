import { describe, it, expect, beforeEach } from 'vitest'
import { useAppStore } from '../../store/useAppStore'

beforeEach(() => {
  useAppStore.setState(useAppStore.getInitialState())
  localStorage.clear()
})

describe('completeLesson', () => {
  it('marks lesson as done and awards XP', () => {
    useAppStore.getState().completeLesson('calories-intro', 100, 20)
    const state = useAppStore.getState()
    expect(state.lessons['calories-intro'].status).toBe('done')
    expect(state.xp).toBe(20)
  })

  it('unlocks the next lesson', () => {
    useAppStore.getState().completeLesson('calories-intro', 100, 20)
    expect(useAppStore.getState().lessons['calories-balance'].status).toBe('active')
  })

  it('increments dailyLessonsCompleted', () => {
    useAppStore.getState().completeLesson('calories-intro', 75, 15)
    expect(useAppStore.getState().dailyLessonsCompleted).toBe(1)
  })
})

describe('loseHeart', () => {
  it('decrements hearts by 1', () => {
    const initial = useAppStore.getState().hearts
    useAppStore.getState().loseHeart()
    expect(useAppStore.getState().hearts).toBe(initial - 1)
  })

  it('never goes below 0', () => {
    for (let i = 0; i < 10; i++) useAppStore.getState().loseHeart()
    expect(useAppStore.getState().hearts).toBe(0)
  })
})

describe('resetHearts', () => {
  it('resets hearts to 5', () => {
    useAppStore.getState().loseHeart()
    useAppStore.getState().resetHearts()
    expect(useAppStore.getState().hearts).toBe(5)
  })
})
