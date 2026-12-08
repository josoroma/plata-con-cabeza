import { describe, expect, it } from 'vitest'

import {
  DCA_STARTS,
  MAX_SUPPLY,
  SAVED_SNAPSHOT,
} from '@/app/(es)/bitcoin-y-cripto/constants'
import {
  blocksToHalving,
  costStats,
  dcaGain,
  dcaStats,
  expectedAttempts,
  feeRange,
  findDcaStart,
  hashBlock,
  heightAtYear,
  impactStats,
  liveView,
  mine,
  sha256,
  splitHash,
  subsidyAt,
  supplyAt,
  supplyCurve,
  verdictFeedback,
} from '@/app/(es)/bitcoin-y-cripto/utils'

describe('sha256', () => {
  it('matches the published test vectors', () => {
    expect(sha256('')).toBe(
      'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    )
    expect(sha256('abc')).toBe(
      'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
    )
    expect(
      sha256('abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq'),
    ).toBe('248d6a61d20638b8e5c026930c3e6039a33ce45964ff2167f6ecedd419db06c1')
  })

  it('handles text beyond the ASCII range', () => {
    expect(sha256('₡')).toHaveLength(64)
    expect(sha256('₡')).not.toBe(sha256('C'))
  })
})

describe('mining demo', () => {
  it('finds a nonce whose hash meets the target', () => {
    const result = mine('original', 2, 0)
    expect(result.isFound).toBe(true)
    expect(hashBlock('original', result.nonce).startsWith('00')).toBe(true)
    expect(result.attempts).toBe(result.nonce + 1)
  })

  it('stops at the limit when nothing is found', () => {
    expect(mine('original', 12, 0, 50)).toEqual({
      nonce: 49,
      attempts: 50,
      isFound: false,
    })
  })

  it('invalidates the work when the contents change', () => {
    const { nonce } = mine('original', 3, 0)
    expect(splitHash(hashBlock('original', nonce), 3).isValid).toBe(true)
    expect(splitHash(hashBlock('monto', nonce), 3).isValid).toBe(false)
  })

  it('multiplies the expected work by 16 per extra zero', () => {
    expect(expectedAttempts(1)).toBe(16)
    expect(expectedAttempts(4)).toBe(65_536)
  })
})

describe('supply schedule', () => {
  it('halves the subsidy every 210 000 blocks', () => {
    expect(subsidyAt(0)).toBe(50)
    expect(subsidyAt(209_999)).toBe(50)
    expect(subsidyAt(210_000)).toBe(25)
    expect(subsidyAt(979_113)).toBe(3.125)
  })

  it('reproduces the supply read from the network on 7 December 2026', () => {
    expect(supplyAt(979_113)).toBeCloseTo(20_122_228.125, 3)
    expect(blocksToHalving(979_113)).toBe(70_887)
  })

  it('never passes 21 million', () => {
    expect(supplyAt(6_930_000)).toBeLessThan(MAX_SUPPLY)
    expect(supplyAt(6_930_000)).toBeGreaterThan(MAX_SUPPLY - 1)
  })

  it('maps years to heights between halvings', () => {
    expect(heightAtYear(2008)).toBe(0)
    expect(heightAtYear(2024.3)).toBe(840_000)
    expect(heightAtYear(2027)).toBeGreaterThan(979_113)
  })

  it('builds a curve that only grows', () => {
    const curve = supplyCurve()
    expect(curve[0]).toMatchObject({ year: 2009, supply: 0 })
    expect(
      curve.every(
        (point, index) =>
          index === 0 || point.supply >= curve[index - 1].supply,
      ),
    ).toBe(true)
  })
})

describe('live panel', () => {
  it('falls back to the saved snapshot', () => {
    const view = liveView(null)
    expect(view.status).toContain('6 de diciembre de 2026')
    expect(view.stats[0].value).toContain('46')
  })

  it('uses live values and fills gaps with saved ones', () => {
    const view = liveView({
      takenAt: '2026-12-07T20:05:00.000Z',
      priceUsd: 50_000,
      colonesPerDollar: null,
      height: 980_000,
      feeFast: null,
      feeSlow: null,
    })
    // 20:05 UTC is 2:05 p. m. in Costa Rica (UTC−6, no daylight saving).
    expect(view.status).toMatch(
      /^Datos consultados el 7 de diciembre de 2026 a las 2:05.*hora de Costa Rica\.$/,
    )
    expect(view.stats[1].hint).toContain(
      String(SAVED_SNAPSHOT.colonesPerDollar).replace('.', ','),
    )
    expect(view.network[3].value.replace(/\D/g, '')).toBe('70000')
  })
})

describe('periodic purchases', () => {
  it('reports the plan started in January 2024 as a loss of about 36%', () => {
    expect(dcaGain(findDcaStart('ene-2024')) * 100).toBeCloseTo(-36.1, 1)
  })

  it('scales with the monthly amount', () => {
    const start = DCA_STARTS[0]
    const stats = dcaStats(start, 200)
    expect(stats[0].value.replace(/\D/g, '')).toBe(String(start.invested * 2))
  })
})

describe('position size and costs', () => {
  it('multiplies weight by fall', () => {
    const stats = impactStats({ weight: 0.1, fall: 0.7, portfolio: 10_000 })
    expect(stats[1].value.replace(/\D/g, '')).toBe('700')
    expect(stats[2].value).toContain('7,0')
  })

  it('adds spread, fee and withdrawal', () => {
    const stats = costStats({
      amount: 100_000,
      spread: 0.02,
      fee: 0.01,
      withdrawal: 0,
    })
    // 2 000 of spread plus 1% of the remaining 98 000.
    expect(stats[0].value.replace(/\D/g, '')).toBe('2980')
  })
})

describe('drills', () => {
  it('grades a verdict', () => {
    const round = {
      id: 'x',
      prompt: '',
      lines: [],
      truth: true,
      explanation: 'porque sí',
    }
    expect(verdictFeedback(round, true).isCorrect).toBe(true)
    expect(verdictFeedback(round, false)).toEqual({
      isCorrect: false,
      text: 'porque sí',
    })
  })
})

describe('feeRange', () => {
  it('collapses equal estimates into one figure', () => {
    expect(feeRange(1, 1)).toBe('1 sat/vB')
    expect(feeRange(2, 5)).toBe('2 a 5 sat/vB')
  })
})
