import StatBar from './components/StatBar'
import HeroCard from './components/HeroCard'

function App() {
  return (
    <>
      <StatBar label="Strength" value={80} />
      <HeroCard hero={{ id: '1', name: 'Iron Man', alias: 'Tony Stark', emoji: '🦾', role: 'Strategist', power: 78, intellect: 98, agility: 70, bio: 'Genius inventor who fights in a powered suit of his own design.' }} />
    </>
  )
}

export default App