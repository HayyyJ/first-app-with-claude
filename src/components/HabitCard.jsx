import { Pencil, Trash2, Check } from 'lucide-react'
import StreakBadge from './StreakBadge'
import CompletionRate from './CompletionRate'

export default function HabitCard({ habit, isCompletedToday, streak, completionRate, onToggle, onEdit, onDelete }) {
  return (
    <div
      className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex items-center gap-4 border-l-4 transition-shadow hover:shadow-md"
      style={{ borderLeftColor: habit.color }}
    >
      <span className="text-3xl select-none">{habit.icon}</span>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="font-semibold text-gray-800 truncate">{habit.name}</h3>
        </div>
        {habit.description && (
          <p className="text-sm text-gray-400 truncate mb-2">{habit.description}</p>
        )}
        <div className="flex items-center gap-4">
          <StreakBadge streak={streak} />
          <div className="flex-1 min-w-0">
            <CompletionRate rate={completionRate} />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={() => onEdit(habit)}
          className="p-1.5 text-gray-400 hover:text-indigo-500 rounded-lg hover:bg-indigo-50 transition-colors"
          aria-label="Edit habit"
        >
          <Pencil size={15} />
        </button>
        <button
          onClick={() => onDelete(habit.id)}
          className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors"
          aria-label="Delete habit"
        >
          <Trash2 size={15} />
        </button>
        <button
          onClick={() => onToggle(habit.id)}
          className={`w-9 h-9 rounded-xl flex items-center justify-center border-2 transition-all ${
            isCompletedToday
              ? 'bg-emerald-500 border-emerald-500 text-white'
              : 'border-gray-200 text-gray-300 hover:border-emerald-400 hover:text-emerald-400'
          }`}
          aria-label={isCompletedToday ? 'Mark incomplete' : 'Mark complete'}
        >
          <Check size={18} strokeWidth={3} />
        </button>
      </div>
    </div>
  )
}
