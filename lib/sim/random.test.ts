import { describe, expect, it } from 'vitest'

import { seedFrom, seeded, shuffle } from '@/lib/sim/random'

describe('random', () => {
  it('hashes text with FNV-1a', () => {
    expect(seedFrom('')).toBe(0x811c9dc5)
    expect(seedFrom('a')).toBe(0xe40c292c)
    expect(seedFrom('velas')).not.toBe(seedFrom('bonos'))
  })

  it('shuffles a copy, keeps every item and repeats with the same seed', () => {
    const items = [1, 2, 3, 4, 5, 6]
    const dealt = shuffle(items, seeded(7))
    expect(items).toEqual([1, 2, 3, 4, 5, 6])
    expect([...dealt].sort((a, b) => a - b)).toEqual(items)
    expect(shuffle(items, seeded(7))).toEqual(dealt)
  })
})
