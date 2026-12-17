import { useMemo, useState } from 'react'
import type { RoleFilter, SortKey } from './types'
import { ROLES } from './types'
import { HEROES } from './data/heroes'
import HeroCard from './components/HeroCard'
import SearchBar from './components/SearchBar'
import SegmentedControl from './components/SegmentedControl'

const ROLE_OPTIONS: readonly RoleFilter[] = ['All', ...ROLES]

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'name', label: 'Name' },
  { value: 'power', label: 'Power' },
  { value: 'intellect', label: 'Intellect' },
  { value: 'agility', label: 'Agility' },
]

export default function App() {
  const [query, setQuery] = useState('')
  const [role, setRole] = useState<RoleFilter>('All')
  const [sortKey, setSortKey] = useState<SortKey>('name')

  const visibleHeroes = useMemo(() => {
    const q = query.trim().toLowerCase()

    return HEROES
      .filter((h) => role === 'All' || h.role === role)
      .filter((h) => h.name.toLowerCase().includes(q) || h.alias.toLowerCase().includes(q))
      .sort((a, b) => {
        if (sortKey === 'name') return a.name.localeCompare(b.name)
        return b[sortKey] - a[sortKey]
      })
  }, [query, role, sortKey])

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-5 py-16">
      <header className="mb-10">
        <p className="text-sm font-medium text-[#6e6e73]">Earth's Mightiest</p>
        <h1 className="mt-1 text-4xl font-semibold tracking-tight sm:text-5xl">Roster</h1>
      </header>

      <div className="mb-8 flex flex-col gap-4">
        <SearchBar value={query} onChange={setQuery} />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <SegmentedControl
            label="Filter by role"
            options={ROLE_OPTIONS}
            value={role}
            onChange={setRole}
          />

          <label className="flex items-center gap-2 text-sm text-[#6e6e73]">
            Sort by
            <select
              value={sortKey}
              onChange={(e) => setSortKey(e.target.value as SortKey)}
              className="rounded-xl bg-white px-3 py-2 text-sm text-[#1d1d1f] shadow-sm ring-1 ring-black/5 outline-none focus:ring-2 focus:ring-[#0071e3]"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <p className="mb-4 text-sm text-[#86868b]">
        {visibleHeroes.length} {visibleHeroes.length === 1 ? 'hero' : 'heroes'}
      </p>

      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleHeroes.map((hero) => (
          <HeroCard key={hero.id} hero={hero} />
        ))}
      </section>

      {visibleHeroes.length === 0 && (
        <p className="py-16 text-center text-[#86868b]">No heroes match your search.</p>
      )}
    </main>
  )
}