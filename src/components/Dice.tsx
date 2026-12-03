import type { Die } from '../game/types.ts'

type DiceProps = {
    die: Die
    onClick: () => void
}

export default function Dice({ die, onClick}: DiceProps) {
    let displayValue: string | number

    if (die.value === null) {
        displayValue = '?'
    } else {
        displayValue = die.value
    }

    return (
        <button onClick={onClick}>
            {displayValue}
        </button>
    )
}