import { describe, expect, it } from 'vitest'

import { takenAtFrom } from '@/app/api/bitcoin/utils'

describe('bitcoin snapshot', () => {
  const now = new Date('2026-12-07T20:05:00.000Z')

  it('dates the snapshot by when the source answered', () => {
    expect(takenAtFrom('Mon, 07 Dec 2026 18:30:00 GMT', now)).toBe(
      '2026-12-07T18:30:00.000Z',
    )
  })

  it('falls back to the build time without a usable header', () => {
    expect(takenAtFrom(null, now)).toBe(now.toISOString())
    expect(takenAtFrom('ayer', now)).toBe(now.toISOString())
  })
})
