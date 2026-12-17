type StatBarProps = {
  label: string
  value: number
}

export default function StatBar({ label, value }: StatBarProps) {
  return (
    <div className="flex items-center gap-3 text-xs">
      <span className="w-16 text-[#6e6e73]">{label}</span>
      <div
        className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#e8e8ed]"
        role="progressbar"
        aria-label={label}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div 
          className="h-full rounded-full bg-[#0071e3] transition-all duration-700 ease-out"
          style={{ width: `${value}%` }}
        >
        </div>
        <span className="w-6 text-right font-medium tabular-nums">{value}</span>
      </div>
    </div>
  )
}