// XP thresholds per level: [0, 100, 250, 450, 700, 1000, ...]
// Each level requires 50 more XP than the previous gap
const LEVEL_THRESHOLDS = [0, 100, 250, 450, 700, 1000, 1350, 1750]

export function getLevelFromXP(xp: number): number {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_THRESHOLDS[i]) return i + 1
  }
  return 1
}

export function getXPToNextLevel(xp: number): { current: number; needed: number } {
  const level = getLevelFromXP(xp)
  const levelStart = LEVEL_THRESHOLDS[level - 1] ?? 0
  const levelEnd = LEVEL_THRESHOLDS[level] ?? LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1]
  const needed = Math.max(levelEnd - levelStart, 1)
  return {
    current: xp - levelStart,
    needed,
  }
}

const LEVEL_LABELS: Record<number, string> = {
  1: 'Beginner', 2: 'Learner', 3: 'Scholar',
  4: 'Nutritionist', 5: 'Expert', 6: 'Master',
  7: 'Guru', 8: 'Legend',
}

export function getLevelLabel(level: number): string {
  return LEVEL_LABELS[level] ?? 'Legend'
}
