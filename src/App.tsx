import './App.css'
import Dice from './components/Dice.tsx'
import type { Die } from './game/types.ts'

function App() {
  const die: Die = {
    value: 5,
    held: false
  }
  
  function handleDiceClick() {
    console.log('Die clicked')
  }

  return (
    <main>
      <h1>Shotzy</h1>

      <Dice
          die={die}
          onClick={handleDiceClick}
      />
    </main>
  )
}

export default App