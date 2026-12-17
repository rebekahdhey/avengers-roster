export const ROLES = ['Powerhouse', 'Strategist', 'Scout', 'Tactician'] as const

export type Role = (typeof ROLES)[number]
export type RoleFilter = Role | 'All' 
export type SortKey = 'name' | 'power' | 'intellect' | 'agility'

export type Hero = {
  id: string
  name: string
  alias: string
  emoji: string
  role: Role
  power: number
  intellect: number
  agility: number
  bio: string
}

