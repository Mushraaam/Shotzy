import './App.css'
import Dice from './components/Dice.tsx'
import type { Die } from './game/types.ts'

function App() {
    const unrolledDie: Die = {
      value: null,
      held: false
    }

    const rolledDie: Die = {
      value: 5,
      held: false
    }

    const heldDie: Die = {
      value: 5,
      held: true
    }
  
  function handleDiceClick() {
    console.log('Die clicked')
  }

  return (
    <main>
      <h1>Shotzy</h1>

      <div className="dice-preview">
          <Dice
              die={unrolledDie}
              onClick={handleDiceClick}
          />

          <Dice
              die={rolledDie}
              onClick={handleDiceClick}
          />

          <Dice
              die={heldDie}
              onClick={handleDiceClick}
          />
      </div>
    </main>
  )
}

export default App