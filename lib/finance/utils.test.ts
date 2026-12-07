import { describe, expect, it } from 'vitest'

import { ANNUAL_RETURNS } from '@/lib/data/constants'
import {
  annualised,
  compound,
  deviation,
  growthPath,
  maxDrawdown,
  realRate,
  recoveryGain,
  savingsPath,
  weighted,
} from '@/lib/finance/utils'

describe('compound and annualised', () => {
  it('chains yearly returns', () => {
    expect(compound([10, -10])).toBeCloseTo(0.99, 10)
    expect(compound([])).toBe(1)
  })

  it('finds the yearly rate behind a growth factor', () => {
    expect(annualised(1.21, 2)).toBeCloseTo(0.1, 10)
    expect(annualised(1, 0)).toBe(0)
  })

  it('reproduces the S&P 500 record for 1990 to 2025', () => {
    const growth = compound(ANNUAL_RETURNS.map((row) => row.sp500))
    expect(growth).toBeCloseTo(40.11, 0)
    expect(annualised(growth, ANNUAL_RETURNS.length) * 100).toBeCloseTo(10.8, 1)
  })
})

describe('paths and risk', () => {
  it('builds a path that includes the start', () => {
    expect(growthPath([100, -50], 10)).toEqual([10, 20, 10])
  })

  it('measures the deepest fall from a high', () => {
    expect(maxDrawdown([100, 120, 60, 90, 130])).toEqual({
      depth: -0.5,
      peak: 1,
      trough: 2,
    })
    expect(maxDrawdown([1, 2, 3]).depth).toBe(0)
  })

  it('computes the sample standard deviation', () => {
    expect(deviation([2, 4, 4, 4, 5, 5, 7, 9])).toBeCloseTo(2.138, 3)
    expect(deviation([5])).toBe(0)
  })

  it('shows that losses need larger gains to recover', () => {
    expect(recoveryGain(0.5)).toBeCloseTo(1, 10)
    expect(recoveryGain(0.2)).toBeCloseTo(0.25, 10)
  })
})

describe('rates', () => {
  it('removes inflation from a nominal return', () => {
    expect(realRate(0.1, 0.03)).toBeCloseTo(0.06796, 5)
  })

  it('weights values', () => {
    expect(weighted([10, 2], [0.6, 0.4])).toBeCloseTo(6.8, 10)
  })
})

describe('savingsPath', () => {
  it('adds contributions without growth when the rate is zero', () => {
    const path = savingsPath({ initial: 1000, monthly: 100, years: 2, rate: 0 })
    expect(path.map((point) => point.balance)).toEqual([1000, 2200, 3400])
    expect(path[2].contributed).toBe(3400)
  })

  it('compounds a lump sum at the yearly rate', () => {
    const path = savingsPath({
      initial: 1000,
      monthly: 0,
      years: 10,
      rate: 0.07,
    })
    expect(path[10].balance).toBeCloseTo(1000 * 1.07 ** 10, 6)
  })

  it('charges the fee on the balance', () => {
    const free = savingsPath({
      initial: 1000,
      monthly: 0,
      years: 30,
      rate: 0.07,
    })
    const paid = savingsPath({
      initial: 1000,
      monthly: 0,
      years: 30,
      rate: 0.07,
      fee: 0.01,
    })
    expect(paid[30].balance / free[30].balance).toBeCloseTo(0.99 ** 30, 6)
  })
})
