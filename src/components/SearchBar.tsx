type SearchBarProps = {
  value: string
  onChange: (value: string) => void
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <input
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search heroes"
      aria-label="Search heroes"
      className="w-full rounded-2xl bg-white/70 px-5 py-3.5 text-[15px] shadow-sm ring-1 ring-black/5 backdrop-blur-xl outline-none transition placeholder:text-[#86868b] focus:ring-2 focus:ring-[#0071e3]"
    />
  )
}