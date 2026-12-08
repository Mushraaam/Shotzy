import { useState } from 'react'
import './App.css'
import DiceBoard from './components/DiceBoard.tsx'
import type { Die } from './game/types.ts'
import { createDice, rollDice, toggleHold } from './game/dice.ts'

function App() {
  const [dice, setDice] = useState<Die[]>(createDice)

  function handleRoll() {
    setDice(rollDice(dice))
  }
  
  function handleDiceClick(index: number) {
    setDice(previousDice => toggleHold(previousDice, index))
  }

  return (
    <main>
      <h1>Shotzy</h1>

      <DiceBoard
          dice={dice}
          onDiceClick={handleDiceClick}
      />

      <button
          className="roll-button"
          onClick={handleRoll}
      >
          Roll dice
      </button>
    </main>
  )
}

export default App