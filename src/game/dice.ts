/*
 * Handles dice generation, holding and rerolling.
 */

import type { DiceValue, Die } from "./types";

export const DICE_COUNT = 6

export function rollDie(): DiceValue {
    const random = new Uint8Array(1)

    // Avoid modulo bias by rejecting values from 252 to 255.
    do {
        crypto.getRandomValues(random)
    } while (random[0] >= 252)

    return ((random[0] % 6) + 1) as DiceValue
}

export function createDice(): Die[] {
    return Array.from({ length: DICE_COUNT }, () => ({
        value: null,
        held: false,
    }))
}

export function rollDice(dice: Die[]): Die[] {
    return dice.map(die => {
        if (die.held) {
            return die
        } else {
            return { ...die, value: rollDie() }
        }
    })
}

export function toggleHold(dice: Die[], index: number): Die[] {
    return dice.map((die, i) => {
        if (i == index && die.value !== null) {
            return { ...die, held: !die.held}
        } else {
            return die
        }
    })
}