import { PlusCircle } from 'lucide-react'

export default function EmptyState({ onAddClick }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="text-6xl mb-4">🌱</div>
      <h2 className="text-xl font-semibold text-gray-700 mb-2">No habits yet</h2>
      <p className="text-gray-400 mb-6">Add your first habit and start building streaks!</p>
      <button
        onClick={onAddClick}
        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium transition-colors"
      >
        <PlusCircle size={18} />
        Add your first habit
      </button>
    </div>
  )
}
