type SegmentedControlProps<T extends string> = {
  label: string
  options: readonly T[]
  value: T
  onChange: (value: T) => void
}

export default function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
}: SegmentedControlProps<T>) {
  return (
    <div className="max-w-full overflow-x-auto">
      <div
        role="radiogroup"
        aria-label={label}
        className="inline-flex gap-1 rounded-xl bg-black/5 p-1"
      >
        {options.map((option) => (
          <button
            key={option}
            role="radio"
            aria-checked={option === value}
            onClick={() => onChange(option)}
            className={`rounded-lg px-4 py-1.5 text-sm font-medium whitespace-nowrap transition ${
              option === value
                ? 'bg-white shadow-sm'
                : 'text-[#6e6e73] hover:text-[#1d1d1f]'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  )
}