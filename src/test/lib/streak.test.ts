import { describe, it, expect } from 'vitest'
import { shouldIncrementStreak, getNewStreak } from '../../lib/streak'

describe('shouldIncrementStreak', () => {
  it('returns true when lastDate was yesterday', () => {
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]
    expect(shouldIncrementStreak(yesterday)).toBe(true)
  })
  it('returns false when lastDate was today (already counted)', () => {
    const today = new Date().toISOString().split('T')[0]
    expect(shouldIncrementStreak(today)).toBe(false)
  })
  it('returns false when lastDate was 2 days ago (streak broken)', () => {
    const twoDaysAgo = new Date(Date.now() - 172800000).toISOString().split('T')[0]
    expect(shouldIncrementStreak(twoDaysAgo)).toBe(false)
  })
})

describe('getNewStreak', () => {
  it('increments streak when yesterday was last active', () => {
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]
    expect(getNewStreak(5, yesterday)).toBe(6)
  })
  it('resets to 1 when streak broken', () => {
    const old = '2020-01-01'
    expect(getNewStreak(10, old)).toBe(1)
  })
  it('keeps streak when already logged today', () => {
    const today = new Date().toISOString().split('T')[0]
    expect(getNewStreak(5, today)).toBe(5)
  })
})
