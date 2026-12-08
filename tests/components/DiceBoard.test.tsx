// @vitest-environment jsdom

import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom/vitest'
import DiceBoard from '../../src/components/DiceBoard.tsx'
import type { Die } from '../../src/game/types.ts'

afterEach(() => {
    cleanup()
})

const dice: Die[] = [
    { value: 1, held: false },
    { value: 2, held: true },
    { value: 3, held: false },
    { value: 4, held: false },
    { value: 5, held: true },
    { value: 6, held: false }
]

describe('DiceBoard', () => {
    it('renders all six dice with their correct values', () => {
        render(
            <DiceBoard
                dice={dice}
                onDiceClick={vi.fn()}
            />
        )

        expect(screen.getAllByRole('button')).toHaveLength(6)

        for (const die of dice) {
            const button = screen.getByRole('button', {
                name: `Die showing ${die.value}`
            })

            expect(button).toBeInTheDocument()
            expect(button).toHaveAttribute(
                'aria-pressed',
                String(die.held)
            )
        }
    })

    it('forwards the correct index when a die is clicked', async () => {
        const user = userEvent.setup()
        const onDiceClick = vi.fn()

        render(
            <DiceBoard
                dice={dice}
                onDiceClick={onDiceClick}
            />
        )

        const die = screen.getByRole('button', {
            name: 'Die showing 3'
        })

        await user.click(die)

        expect(onDiceClick).toHaveBeenCalledTimes(1)
        expect(onDiceClick).toHaveBeenCalledWith(2)
    })
})
