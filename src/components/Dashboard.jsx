import HabitCard from './HabitCard'
import EmptyState from './EmptyState'
import { calculateStreak, calculateCompletionRate } from '../utils/streaks'
import { getTodayString } from '../utils/dateHelpers'

export default function Dashboard({ habits, completions, onToggle, onEdit, onDelete, onAddClick }) {
  const today = getTodayString()

  const totalHabits = habits.length
  const completedToday = habits.filter(h => completions[`${h.id}::${today}`]).length

  if (habits.length === 0) {
    return (
      <main className="max-w-2xl mx-auto px-4 py-8">
        <EmptyState onAddClick={onAddClick} />
      </main>
    )
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-6 space-y-4">
      {/* Summary bar */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-5 py-4 flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-400">Today's progress</p>
          <p className="text-2xl font-bold text-gray-800">
            {completedToday} <span className="text-gray-300 font-normal">/</span> {totalHabits}
          </p>
        </div>
        <div className="w-16 h-16 relative">
          <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="#f1f5f9" strokeWidth="3" />
            <circle
              cx="18" cy="18" r="15.9" fill="none"
              stroke="#6366f1" strokeWidth="3"
              strokeDasharray={`${totalHabits ? (completedToday / totalHabits) * 100 : 0} 100`}
              strokeLinecap="round"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-gray-700">
            {totalHabits ? Math.round((completedToday / totalHabits) * 100) : 0}%
          </span>
        </div>
      </div>

      {/* Habit list */}
      <div className="space-y-3">
        {habits.map(habit => (
          <HabitCard
            key={habit.id}
            habit={habit}
            isCompletedToday={!!completions[`${habit.id}::${today}`]}
            streak={calculateStreak(habit.id, completions, habit.createdAt)}
            completionRate={calculateCompletionRate(habit.id, completions, habit.createdAt)}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </main>
  )
}
