import { PlusCircle } from 'lucide-react'

export default function Header({ onAddClick }) {
  return (
    <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-10">
      <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">✨</span>
          <h1 className="text-xl font-bold text-gray-800">Habit Tracker</h1>
        </div>
        <button
          onClick={onAddClick}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl font-medium text-sm transition-colors"
        >
          <PlusCircle size={16} />
          Add Habit
        </button>
      </div>
    </header>
  )
}
