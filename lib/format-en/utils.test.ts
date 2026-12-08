import { describe, expect, it } from 'vitest'

import {
  formatColones,
  formatDate,
  formatDollars,
  formatMonth,
  formatPercent,
  formatSignedPercent,
  formatValue,
  formatYears,
} from '@/lib/format-en/utils'

describe('English formatting', () => {
  it('uses comma thousands and point decimals', () => {
    expect(formatDollars(1234.5, 2)).toBe('$1,234.50')
    expect(formatColones(1250000)).toBe('₡1,250,000')
    expect(formatPercent(0.125)).toBe('12.5%')
    expect(formatSignedPercent(-0.034)).toBe('−3.4%')
    expect(formatValue(0.05, 'signed-percent')).toBe('+5.0%')
  })

  it('writes years and dates in English', () => {
    expect(formatYears(1)).toBe('1 year')
    expect(formatYears(30)).toBe('30 years')
    expect(formatDate('2026-12-06')).toBe('December 6, 2026')
    expect(formatMonth('2026-09-01')).toBe('Sep 2026')
  })
})
