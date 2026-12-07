import { describe, expect, it } from 'vitest'

import {
  formatColones,
  formatDate,
  formatMonth,
  formatDollars,
  formatPercent,
  formatSignedPercent,
  formatValue,
} from '@/lib/format/utils'

const NBSP = ' '

describe('formatters', () => {
  it('writes colones the Costa Rican way', () => {
    expect(formatColones(1234567.5)).toBe(`₡1${NBSP}234${NBSP}568`)
  })

  it('writes dollars with a plain dollar sign', () => {
    expect(formatDollars(1234.5, 2)).toBe(`$1${NBSP}234,50`)
  })

  it('takes fractions for percentages', () => {
    expect(formatPercent(0.1234)).toBe('12,3%')
    expect(formatSignedPercent(0.05)).toBe('+5,0%')
    expect(formatSignedPercent(-0.05)).toBe('−5,0%')
  })

  it('formats by name', () => {
    expect(formatValue(2.5, 'multiple')).toBe('2,5×')
    expect(formatValue(1, 'years')).toBe('1 año')
  })

  it('writes dates in Spanish', () => {
    expect(formatDate('2026-12-06')).toBe('6 de diciembre de 2026')
  })

  it('uses the Costa Rican name for September', () => {
    expect(formatDate('2026-09-15')).toBe('15 de setiembre de 2026')
    expect(formatMonth('2026-09-01')).toBe('set 2026')
  })
})
