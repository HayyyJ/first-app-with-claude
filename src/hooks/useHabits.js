import { useState } from 'react'
import { loadFromStorage, saveToStorage } from '../utils/storage'
import { getTodayString } from '../utils/dateHelpers'

const KEY = 'habit-tracker-habits'

export function useHabits() {
  const [habits, setHabits] = useState(() => loadFromStorage(KEY, []))

  function addHabit(data) {
    const newHabit = {
      id: crypto.randomUUID(),
      createdAt: getTodayString(),
      ...data,
    }
    const updated = [...habits, newHabit]
    setHabits(updated)
    saveToStorage(KEY, updated)
  }

  function updateHabit(updated) {
    const next = habits.map(h => (h.id === updated.id ? updated : h))
    setHabits(next)
    saveToStorage(KEY, next)
  }

  function deleteHabit(id) {
    const next = habits.filter(h => h.id !== id)
    setHabits(next)
    saveToStorage(KEY, next)
  }

  return { habits, addHabit, updateHabit, deleteHabit }
}
