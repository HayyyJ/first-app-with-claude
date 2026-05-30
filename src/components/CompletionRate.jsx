export default function CompletionRate({ rate }) {
  return (
    <div className="flex items-center gap-2 min-w-0">
      <div className="flex-1 bg-gray-100 rounded-full h-1.5 min-w-[60px]">
        <div
          className="h-1.5 rounded-full bg-emerald-400 transition-all duration-300"
          style={{ width: `${rate}%` }}
        />
      </div>
      <span className="text-xs text-gray-400 w-8 text-right">{rate}%</span>
    </div>
  )
}
