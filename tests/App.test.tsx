// @vitest-environment jsdom

import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom/vitest'
import App from '../src/App.tsx'

afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
})

describe('App', () => {
    it('starts with six unrolled dice', () => {
        render(<App />)

        const dice = screen.getAllByRole('button', {
            name: '?'
        })

        expect(dice).toHaveLength(6)

        for (const die of dice) {
            expect(die).toBeDisabled()
        }
    })

    it('rolls all six dice when the roll button is clicked', async () => {
        const user = userEvent.setup()

        render(<App />)

        const rollButton = screen.getByRole('button', {
            name: 'Roll dice'
        })

        await user.click(rollButton)

        const dice = screen.getAllByRole('button', {
            name: /^Die showing [1-6]$/
        })

        expect(dice).toHaveLength(6)

        for (const die of dice) {
            expect(die).toBeEnabled()
        }
    })

    it('preserves held dice and rerolls released dice', async () => {
        const user = userEvent.setup()

        let randomValue = 0

        vi.spyOn(crypto, 'getRandomValues')
            .mockImplementation(array => {
                if (array instanceof Uint8Array) {
                    array[0] = randomValue
                }

                return array
            })

        render(<App />)

        const rollButton = screen.getByRole('button', {
            name: 'Roll dice'
        })

        // First roll: all dice show 1.
        await user.click(rollButton)

        const dice = screen.getAllByRole('button', {
            name: 'Die showing 1'
        })

        expect(dice).toHaveLength(6)

        // Hold the first die.
        await user.click(dice[0]!)

        expect(dice[0]).toHaveAttribute(
            'aria-pressed', 'true'
        )

        // Second roll: unheld dice show 2.
        randomValue = 1

        await user.click(rollButton)

        const heldDie = screen.getByRole('button', {
            name: 'Die showing 1'
        })

        expect(heldDie).toHaveAttribute(
            'aria-pressed', 'true'
        )

        expect(screen.getAllByRole('button', {
            name: 'Die showing 2'
        })).toHaveLength(5)

        // Release the held die.
        await user.click(heldDie)

        expect(heldDie).toHaveAttribute(
            'aria-pressed', 'false'
        )

        // Third roll: all dice show 3.
        randomValue = 2

        await user.click(rollButton)

        expect(screen.getAllByRole('button', {
            name: 'Die showing 3'
        })).toHaveLength(6)
    })
})
