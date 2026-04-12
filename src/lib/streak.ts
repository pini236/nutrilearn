export function getToday(): string {
  return new Date().toISOString().split('T')[0]
}

export function getYesterday(): string {
  return new Date(Date.now() - 86400000).toISOString().split('T')[0]
}

export function shouldIncrementStreak(lastActiveDate: string): boolean {
  return lastActiveDate === getYesterday()
}

export function getNewStreak(currentStreak: number, lastActiveDate: string): number {
  const today = getToday()
  if (lastActiveDate === today) return currentStreak
  if (lastActiveDate === getYesterday()) return currentStreak + 1
  return 1
}
