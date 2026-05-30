import { useState } from 'react'
import { loadFromStorage, saveToStorage } from '../utils/storage'

const KEY = 'habit-tracker-completions'

export function useCompletions() {
  const [completions, setCompletions] = useState(() => loadFromStorage(KEY, {}))

  function toggleCompletion(habitId, date) {
    const key = `${habitId}::${date}`
    const next = { ...completions }
    if (next[key]) {
      delete next[key]
    } else {
      next[key] = true
    }
    setCompletions(next)
    saveToStorage(KEY, next)
  }

  function isCompleted(habitId, date) {
    return !!completions[`${habitId}::${date}`]
  }

  function deleteHabitCompletions(habitId) {
    const next = {}
    for (const key of Object.keys(completions)) {
      if (!key.startsWith(`${habitId}::`)) {
        next[key] = completions[key]
      }
    }
    setCompletions(next)
    saveToStorage(KEY, next)
  }

  return { completions, toggleCompletion, isCompleted, deleteHabitCompletions }
}
