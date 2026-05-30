import { Flame } from 'lucide-react'

export default function StreakBadge({ streak }) {
  const active = streak > 0
  return (
    <div className={`flex items-center gap-1 text-sm font-semibold ${active ? 'text-orange-500' : 'text-gray-400'}`}>
      <Flame size={16} fill={active ? 'currentColor' : 'none'} />
      <span>{streak}</span>
    </div>
  )
}
