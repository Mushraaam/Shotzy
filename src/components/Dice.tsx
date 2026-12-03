import type { Die, DiceValue } from '../game/types.ts'
import './Dice.css'
 
const PIP_POSITIONS: Record<DiceValue, number[]> = {
    1: [5],
    2: [1, 9],
    3: [1,5,9],
    4: [1, 3, 7, 9],
    5: [1, 3, 5, 7, 9],
    6: [1, 3, 4, 6, 7, 9]
}

type DiceProps = {
    die: Die
    onClick: () => void
}

export default function Dice({ die, onClick}: DiceProps) {
    if (die.value === null) {
        return (
            <button className="dice unrolled" disabled>
                ?
            </button>
        )
    }

    const position = PIP_POSITIONS[die.value]

    let className = 'dice'

    if (die.held) {
        className = 'dice held'
    }

    return (
        <button
            className={className}
            onClick={onClick}
            aria-label={`Die showing ${die.value}`}
            aria-pressed={die.held}
        >
            {position.map(position => (
                <span
                    key={position}
                    className="pip"
                    style={{ gridArea: `pip${position}` }}
                />
            ))}
        </button>
    )
}