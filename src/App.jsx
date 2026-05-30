import { useState } from 'react'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import AddHabitModal from './components/AddHabitModal'
import EditHabitModal from './components/EditHabitModal'
import { useHabits } from './hooks/useHabits'
import { useCompletions } from './hooks/useCompletions'
import { getTodayString } from './utils/dateHelpers'

export default function App() {
  const { habits, addHabit, updateHabit, deleteHabit } = useHabits()
  const { completions, toggleCompletion, deleteHabitCompletions } = useCompletions()
  const [addOpen, setAddOpen] = useState(false)
  const [editingHabit, setEditingHabit] = useState(null)

  function handleToggle(habitId) {
    toggleCompletion(habitId, getTodayString())
  }

  function handleDelete(habitId) {
    deleteHabit(habitId)
    deleteHabitCompletions(habitId)
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header onAddClick={() => setAddOpen(true)} />
      <Dashboard
        habits={habits}
        completions={completions}
        onToggle={handleToggle}
        onEdit={setEditingHabit}
        onDelete={handleDelete}
        onAddClick={() => setAddOpen(true)}
      />
      <AddHabitModal
        isOpen={addOpen}
        onClose={() => setAddOpen(false)}
        onSave={addHabit}
      />
      <EditHabitModal
        habit={editingHabit}
        onClose={() => setEditingHabit(null)}
        onSave={habit => { updateHabit(habit); setEditingHabit(null) }}
      />
    </div>
  )
}
