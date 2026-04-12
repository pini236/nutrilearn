import { describe, it, expect } from 'vitest'
import { getLevelFromXP, getXPToNextLevel, getLevelLabel } from '../../lib/xp'

describe('getLevelFromXP', () => {
  it('returns level 1 at 0 XP', () => expect(getLevelFromXP(0)).toBe(1))
  it('returns level 2 at 100 XP', () => expect(getLevelFromXP(100)).toBe(2))
  it('returns level 3 at 250 XP', () => expect(getLevelFromXP(250)).toBe(3))
  it('returns level 4 at 450 XP', () => expect(getLevelFromXP(450)).toBe(4))
  it('handles mid-level XP', () => expect(getLevelFromXP(175)).toBe(2))
})

describe('getXPToNextLevel', () => {
  it('returns 100 to reach level 2 from 0 XP', () => expect(getXPToNextLevel(0)).toEqual({ current: 0, needed: 100 }))
  it('returns correct progress mid-level', () => expect(getXPToNextLevel(150)).toEqual({ current: 50, needed: 150 }))
})

describe('getLevelLabel', () => {
  it('returns Beginner for level 1', () => expect(getLevelLabel(1)).toBe('Beginner'))
  it('returns Scholar for level 3', () => expect(getLevelLabel(3)).toBe('Scholar'))
})
