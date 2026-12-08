import './App.css'
import DiceBoard from './components/DiceBoard.tsx'
import type { Die } from './game/types.ts'

function App() {
  const dice: Die[] = [
      { value: 1, held: false },
      { value: 2, held: true },
      { value: 3, held: false },
      { value: 4, held: false },
      { value: 5, held: true },
      { value: 6, held: false }
  ]
  
  function handleDiceClick(index: number) {
    console.log(`Die ${index + 1} clicked`)
  }

  return (
    <main>
      <h1>Shotzy</h1>

      <DiceBoard
          dice={dice}
          onDiceClick={handleDiceClick}
      />
    </main>
  )
}

export default App