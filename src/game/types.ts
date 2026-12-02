/*
 * Defines the types used by the game logic.
 */

export type DiceValue = 1 | 2 | 3 | 4 | 5 | 6

export type Die = {
    value: DiceValue | null
    held: boolean
}