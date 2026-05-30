import { format, subDays, parseISO, differenceInDays } from 'date-fns'

function makeKey(habitId, dateStr) {
  return `${habitId}::${dateStr}`
}

export function calculateStreak(habitId, completions, createdAt) {
  const today = format(new Date(), 'yyyy-MM-dd')
  const todayComplete = completions[makeKey(habitId, today)]

  // Start from today if done, otherwise from yesterday (forgiving streak)
  let current = todayComplete ? parseISO(today) : subDays(parseISO(today), 1)
  let streak = 0

  while (true) {
    const dateStr = format(current, 'yyyy-MM-dd')
    if (dateStr < createdAt) break
    if (!completions[makeKey(habitId, dateStr)]) break
    streak++
    current = subDays(current, 1)
  }

  return streak
}

export function calculateCompletionRate(habitId, completions, createdAt) {
  const today = format(new Date(), 'yyyy-MM-dd')
  const totalDays = differenceInDays(parseISO(today), parseISO(createdAt))

  if (totalDays <= 0) {
    return completions[makeKey(habitId, today)] ? 100 : 0
  }

  let completed = 0
  for (let i = 1; i <= totalDays; i++) {
    const dateStr = format(subDays(parseISO(today), i), 'yyyy-MM-dd')
    if (completions[makeKey(habitId, dateStr)]) completed++
  }

  return Math.round((completed / totalDays) * 100)
}
