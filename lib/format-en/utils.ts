import type { ValueFormat } from '@/lib/format/types'
import {
  formatBitcoin as formatBitcoinIn,
  formatColones as formatColonesIn,
  formatCompact as formatCompactIn,
  formatDate as formatDateIn,
  formatDateTime as formatDateTimeIn,
  formatDollars as formatDollarsIn,
  formatLongMonth as formatLongMonthIn,
  formatMonth as formatMonthIn,
  formatMultiple as formatMultipleIn,
  formatNumber as formatNumberIn,
  formatPercent as formatPercentIn,
  formatPrice as formatPriceIn,
  formatSignedPercent as formatSignedPercentIn,
  formatValue as formatValueIn,
  formatYears as formatYearsIn,
} from '@/lib/format/utils'

// The English edition's formatters: the same names and arguments as
// lib/format/utils, with the locale fixed to en-US ("$1,234.50", "12.3%",
// "December 6, 2026"). English lesson code imports from here.

export const formatNumber = (value: number, digits = 0) =>
  formatNumberIn(value, digits, 'en')

export const formatColones = (value: number) => formatColonesIn(value, 'en')

export const formatDollars = (value: number, digits = 0) =>
  formatDollarsIn(value, digits, 'en')

export const formatPercent = (value: number, digits = 1) =>
  formatPercentIn(value, digits, 'en')

export const formatSignedPercent = (value: number, digits = 1) =>
  formatSignedPercentIn(value, digits, 'en')

export const formatCompact = (value: number) => formatCompactIn(value, 'en')

export const formatPrice = (value: number) => formatPriceIn(value, 'en')

export const formatMultiple = (value: number) => formatMultipleIn(value, 'en')

export const formatYears = (value: number) => formatYearsIn(value, 'en')

export const formatYear = (value: number) => String(Math.round(value))

export const formatBitcoin = (value: number) => formatBitcoinIn(value, 'en')

export const formatValue = (value: number, kind: ValueFormat) =>
  formatValueIn(value, kind, 'en')

export const formatDate = (iso: string) => formatDateIn(iso, 'en')

export const formatMonth = (iso: string) => formatMonthIn(iso, 'en')

export const formatLongMonth = (iso: string) => formatLongMonthIn(iso, 'en')

export const formatDateTime = (iso: string) => formatDateTimeIn(iso, 'en')
