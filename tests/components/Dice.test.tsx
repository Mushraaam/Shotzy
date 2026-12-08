// @vitest-environment jsdom

import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom/vitest'
import Dice from '../../src/components/Dice.tsx'
import type { DiceValue } from '../../src/game/types.ts'

afterEach(() => {
    cleanup()
})

describe('Dice', () => {
    it('displays a disabled question mark when unrolled', async () => {
        const user = userEvent.setup()
        const onClick = vi.fn()

        render(
            <Dice
                die={{ value: null, held: false }}
                onClick={onClick}
            />
        )

        const die = screen.getByRole('button', { name: '?' })

        expect(die).toBeDisabled()
        expect(die).toHaveClass('unrolled')

        await user.click(die)

        expect(onClick).not.toHaveBeenCalled()
    })

    const values: DiceValue[] = [1, 2, 3, 4, 5, 6]

    it.each(values)('displays %i pips', value => {
        render(
            <Dice
                die={{ value: value, held: false }}
                onClick={vi.fn()}
            />
        )

        const die = screen.getByRole('button', {
            name: `Die showing ${value}`
        })

        const pips = die.querySelectorAll('.pip')

        expect(pips.length).toBe(value)
    })

    it('displays a normal rolled die', () => {
        render(
            <Dice
                die={{ value: 5, held: false }}
                onClick={vi.fn()}
            />
        )

        const die = screen.getByRole('button', {
            name: 'Die showing 5'
        })

        expect(die).toBeEnabled()
        expect(die).not.toHaveClass('held')
        expect(die).toHaveAttribute('aria-pressed', 'false')
    })

    it('displays a held die', () => {
        render(
            <Dice
                die={{ value: 5, held: true }}
                onClick={vi.fn()}
            />
        )

        const die = screen.getByRole('button', {
            name: 'Die showing 5'
        })

        expect(die).toHaveClass('held')
        expect(die).toHaveAttribute('aria-pressed', 'true')
    })

    it('calls onClick when a rolled die is clicked', async () => {
        const user = userEvent.setup()
        const onClick = vi.fn()

        render(
            <Dice
                die={{ value: 4, held: false }}
                onClick={onClick}
            />
        )

        const die = screen.getByRole('button', {
            name: 'Die showing 4'
        })

        await user.click(die)

        expect(onClick).toHaveBeenCalledTimes(1)
    })
})
