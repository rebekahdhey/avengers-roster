import type { Hero } from '../types'
import StatBar from './StatBar'

type HeroCardProps = {
  hero: Hero
}

export default function HeroCard({ hero }: HeroCardProps) {
  return (
    <article className="rounded-3xl bg-white/70 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur-xl transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="flex items-start justify-between">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f5f5f7] text-3xl">
          {hero.emoji}
        </span>
        <span className="rounded-full bg-[#f5f5f7] px-3 py-1 text-xs font-medium text-[#6e6e73]">
          {hero.role}
        </span>
      </div>

      <h2 className="mt-4 text-xl font-semibold tracking-tight">{hero.name}</h2>
      <p className="text-sm text-[#86868b]">{hero.alias}</p>
      <p className="mt-3 text-sm leading-relaxed text-[#424245]">{hero.bio}</p>

      <div className="mt-5 flex flex-col gap-2.5">
        <StatBar label="Power" value={hero.power} />
        <StatBar label="Intellect" value={hero.intellect} />
        <StatBar label="Agility" value={hero.agility} />
      </div>
    </article>
  )
}