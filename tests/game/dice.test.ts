import { describe, it, expect, vi, afterEach } from 'vitest'
import {
    createDice,
    rollDie,
    rollDice,
    toggleHold
} from '../../src/game/dice.ts'

afterEach(() => {
    vi.restoreAllMocks()
})

describe('createDice', () => {
    it('creates six dice', () => {
        const dice = createDice()

        expect(dice.length).toBe(6)
    })

    it('creates dice with no value and held set to false', () => {
        const dice = createDice()

        for (const die of dice) {
            expect(die.value).toBeNull()
            expect(die.held).toBe(false)
        }
    })

    it('create six separate dice objects', () => {
        const dice = createDice()

        const uniqueDice = new Set(dice)

        expect(uniqueDice.size).toBe(6)
    })
})

describe('rollDie', () => {
    it('returns a value between 1 and 6', () => {
        for (let i = 0; i < 1000; i++) {
            const value = rollDie()

            expect(value).toBeGreaterThanOrEqual(1)
            expect(value).toBeLessThanOrEqual(6)
        }
    })

    it('returns an integer', () => {
        for (let i = 0; i < 1000; i++) {
            const value = rollDie()

            expect(Number.isInteger(value)).toBe(true)
        }
    })

    it('rejects random values from 252 to 255', () => {
        const values = [252, 253, 254, 255, 251]
        let index = 0

        const mock = vi.spyOn(crypto, 'getRandomValues')

        mock.mockImplementation(array => {
            if (array instanceof Uint8Array) {
                array[0] = values[index++]!
            }

            return array
        })

        expect(rollDie()).toBe(6)
        expect(mock).toHaveBeenCalledTimes(5)
    })
})

describe('rollDice', () => {
    it('rolls all unheld dice', () => {
        const dice = createDice()
        const rolledDice = rollDice(dice)

        expect(rolledDice.length).toBe(6)

        for (const die of rolledDice) {
            expect(die.value).not.toBeNull()
            expect(die.value).toBeGreaterThanOrEqual(1)
            expect(die.value).toBeLessThanOrEqual(6)
            expect(die.held).toBe(false)
        }
    })

    it('preserves held dice', () => {
        const dice = createDice()

        dice[0] = { value: 4, held: true }
        dice[2] = { value: 6, held: true }

        const rolledDice = rollDice(dice)

        expect(rolledDice[0]).toEqual({ value: 4, held: true })
        expect(rolledDice[2]).toEqual({ value: 6, held: true })

        for (const die of rolledDice) {
            expect(die.value).not.toBeNull()
        }
    })

    it('does not modify the original dice', () => {
        const dice = createDice()
        const rolledDice = rollDice(dice)

        expect(rolledDice).not.toBe(dice)

        for (const die of dice) {
            expect(die.value).toBeNull()
            expect(die.held).toBe(false)
        }
    })
})

describe('toggleHold', () => {
    it('holds a rolled die', () => {
        const dice = createDice()
        dice[0] = { value: 4, held: false }

        const updatedDice = toggleHold(dice, 0)

        expect(updatedDice[0]).toEqual({
            value: 4,
            held: true
        })
    })

    it('releases a held die', () => {
        const dice = createDice()
        dice[0] = { value: 4, held: true }

        const updatedDice = toggleHold(dice, 0)

        expect(updatedDice[0]).toEqual({
            value: 4,
            held: false
        })
    })

    it('cannot hold an unrolled die', () => {
        const dice = createDice()
        const updatedDice = toggleHold(dice, 0)

        expect(updatedDice[0]).toEqual({
            value: null,
            held: false
        })
    })

    it('does not change the other dice', () => {
        const dice = rollDice(createDice())
        const updatedDice = toggleHold(dice, 2)

        for (let i = 0; i < dice.length; i++) {
            if (i !== 2) {
                expect(updatedDice[i]).toEqual(dice[i])
            }
        }
    })

    it('does not change dice values', () => {
        const dice = rollDice(createDice())
        const updatedDice = toggleHold(dice, 0)

        expect(updatedDice.map(die => die.value))
            .toEqual(dice.map(die => die.value))
    })

    it('handles invalid indices', () => {
        const dice = rollDice(createDice())

        expect(toggleHold(dice, -1)).toEqual(dice)
        expect(toggleHold(dice, 6)).toEqual(dice)
    })

    it('does not modify the original die', () => {
        const dice = createDice()
        dice[0] = { value: 4, held: false }

        toggleHold(dice, 0)

        expect(dice[0]).toEqual({
            value: 4,
            held: false
        })
    })
})