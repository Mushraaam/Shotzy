import Dice from "./Dice.tsx"
import type { Die } from '../game/types.ts'
import './DiceBoard.css'

type DiceBoardProps = {
    dice: Die[]
    onDiceClick: (index: number) => void
}

export default function DiceBoard({ dice, onDiceClick }: DiceBoardProps) {
    return (
        <div className="dice-board">
            {dice.map((die, index) => (
                <Dice 
                    key={index} 
                    die={die} 
                    onClick={() => onDiceClick(index)}
                />
            ))}
        </div>
    )
}