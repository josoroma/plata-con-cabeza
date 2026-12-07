import { LOCALE, MINUS } from '@/lib/format/constants'
import type { ValueFormat } from '@/lib/format/types'

const cache = new Map<string, Intl.NumberFormat>()

/** Server and browser can disagree on which thin space to use; pick one. */
const tidy = (text: string) => text.replace(/[  ]/g, ' ').replace(/^-/, MINUS)

const format = (value: number, options: Intl.NumberFormatOptions) => {
  const key = JSON.stringify(options)
  const formatter = cache.get(key) ?? new Intl.NumberFormat(LOCALE, options)
  cache.set(key, formatter)
  return tidy(formatter.format(value))
}

export const formatNumber = (value: number, digits = 0) =>
  format(value, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })

export const formatColones = (value: number) =>
  format(value, {
    style: 'currency',
    currency: 'CRC',
    maximumFractionDigits: 0,
  })

export const formatDollars = (value: number, digits = 0) =>
  format(value, {
    style: 'currency',
    currency: 'USD',
    currencyDisplay: 'narrowSymbol',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })

/** Takes a fraction: 0.125 → "12,5%". */
export const formatPercent = (value: number, digits = 1) =>
  format(value, {
    style: 'percent',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })

export const formatSignedPercent = (value: number, digits = 1) =>
  `${value > 0 ? '+' : ''}${formatPercent(value, digits)}`

export const formatCompact = (value: number) =>
  format(value, { notation: 'compact', maximumFractionDigits: 1 })

export const formatPrice = (value: number) => formatNumber(value, 2)

export const formatMultiple = (value: number) => `${formatNumber(value, 1)}×`

export const formatYears = (value: number) =>
  `${formatNumber(value)} ${value === 1 ? 'año' : 'años'}`

/** A calendar year, printed without a thousands separator. */
export const formatYear = (value: number) => String(Math.round(value))

export const formatBitcoin = (value: number) => `${formatNumber(value, 4)} BTC`

const FORMATTERS: Record<ValueFormat, (value: number) => string> = {
  colones: formatColones,
  dollars: (value) => formatDollars(value),
  'dollars-cents': (value) => formatDollars(value, 2),
  percent: (value) => formatPercent(value),
  'percent-fine': (value) => formatPercent(value, 2),
  'signed-percent': (value) => formatSignedPercent(value),
  number: (value) => formatNumber(value),
  decimal: (value) => formatNumber(value, 2),
  compact: formatCompact,
  price: formatPrice,
  multiple: formatMultiple,
  years: formatYears,
  year: formatYear,
  btc: formatBitcoin,
}

/** Formats by name. Use it where a function cannot be passed as a prop. */
export const formatValue = (value: number, kind: ValueFormat) =>
  FORMATTERS[kind](value)

const dateCache = new Map<string, Intl.DateTimeFormat>()

/**
 * Costa Rica writes "setiembre" and abbreviates it "set". ICU does not, and
 * its abbreviation differs by version ("sep" in Node, "sept" in Chrome), so
 * both are mapped to keep server and browser output identical.
 */
const costaRicanMonths = (text: string) =>
  text.replace(/septiembre/g, 'setiembre').replace(/\bsept?\b\.?/g, 'set')

const formatDateWith = (iso: string, options: Intl.DateTimeFormatOptions) => {
  const key = JSON.stringify(options)
  const formatter =
    dateCache.get(key) ??
    new Intl.DateTimeFormat(LOCALE, { ...options, timeZone: 'UTC' })
  dateCache.set(key, formatter)
  return costaRicanMonths(formatter.format(new Date(iso)))
}

/** "2026-12-06" → "6 de diciembre de 2026". */
export const formatDate = (iso: string) =>
  formatDateWith(iso, { dateStyle: 'long' })

/** "2026-12-06" → "dic 2026". */
export const formatMonth = (iso: string) =>
  formatDateWith(iso, { month: 'short', year: 'numeric' })

/** "2026-12-07T20:05:00Z" → "7 de diciembre de 2026 a las 2:05 p. m.", in Costa Rica time. */
export const formatDateTime = (iso: string) =>
  costaRicanMonths(
    new Intl.DateTimeFormat(LOCALE, {
      dateStyle: 'long',
      timeStyle: 'short',
      timeZone: 'America/Costa_Rica',
    }).format(new Date(iso)),
  )
