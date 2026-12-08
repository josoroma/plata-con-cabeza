import { LOCALES, MINUS, TIME_ZONE } from '@/lib/format/constants'
import type { ValueFormat } from '@/lib/format/types'
import type { Locale } from '@/lib/i18n/types'

const cache = new Map<string, Intl.NumberFormat>()

/** Server and browser can disagree on which thin space to use; pick one. */
const tidy = (text: string) => text.replace(/[  ]/g, ' ').replace(/^-/, MINUS)

const format = (
  value: number,
  options: Intl.NumberFormatOptions,
  locale: Locale,
) => {
  const key = `${locale}|${JSON.stringify(options)}`
  const formatter =
    cache.get(key) ?? new Intl.NumberFormat(LOCALES[locale], options)
  cache.set(key, formatter)
  return tidy(formatter.format(value))
}

// Every formatter takes the locale last and defaults to Spanish, so the
// Spanish edition calls them as before. English code imports the same names
// from lib/format-en/utils, which fixes the locale.

export const formatNumber = (
  value: number,
  digits = 0,
  locale: Locale = 'es',
) =>
  format(
    value,
    { minimumFractionDigits: digits, maximumFractionDigits: digits },
    locale,
  )

export const formatColones = (value: number, locale: Locale = 'es') =>
  format(
    value,
    {
      style: 'currency',
      currency: 'CRC',
      currencyDisplay: 'narrowSymbol',
      maximumFractionDigits: 0,
    },
    locale,
  )

export const formatDollars = (
  value: number,
  digits = 0,
  locale: Locale = 'es',
) =>
  format(
    value,
    {
      style: 'currency',
      currency: 'USD',
      currencyDisplay: 'narrowSymbol',
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    },
    locale,
  )

/** Takes a fraction: 0.125 → "12,5%" (es) or "12.5%" (en). */
export const formatPercent = (
  value: number,
  digits = 1,
  locale: Locale = 'es',
) =>
  format(
    value,
    {
      style: 'percent',
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    },
    locale,
  )

export const formatSignedPercent = (
  value: number,
  digits = 1,
  locale: Locale = 'es',
) => `${value > 0 ? '+' : ''}${formatPercent(value, digits, locale)}`

export const formatCompact = (value: number, locale: Locale = 'es') =>
  format(value, { notation: 'compact', maximumFractionDigits: 1 }, locale)

export const formatPrice = (value: number, locale: Locale = 'es') =>
  formatNumber(value, 2, locale)

export const formatMultiple = (value: number, locale: Locale = 'es') =>
  `${formatNumber(value, 1, locale)}×`

const YEAR_WORDS: Record<Locale, [string, string]> = {
  es: ['año', 'años'],
  en: ['year', 'years'],
}

export const formatYears = (value: number, locale: Locale = 'es') =>
  `${formatNumber(value, 0, locale)} ${YEAR_WORDS[locale][value === 1 ? 0 : 1]}`

/** A calendar year, printed without a thousands separator. */
export const formatYear = (value: number) => String(Math.round(value))

export const formatBitcoin = (value: number, locale: Locale = 'es') =>
  `${formatNumber(value, 4, locale)} BTC`

const FORMATTERS: Record<
  ValueFormat,
  (value: number, locale: Locale) => string
> = {
  colones: formatColones,
  dollars: (value, locale) => formatDollars(value, 0, locale),
  'dollars-cents': (value, locale) => formatDollars(value, 2, locale),
  percent: (value, locale) => formatPercent(value, 1, locale),
  'percent-fine': (value, locale) => formatPercent(value, 2, locale),
  'signed-percent': (value, locale) => formatSignedPercent(value, 1, locale),
  number: (value, locale) => formatNumber(value, 0, locale),
  decimal: (value, locale) => formatNumber(value, 2, locale),
  compact: formatCompact,
  price: formatPrice,
  multiple: formatMultiple,
  years: formatYears,
  year: formatYear,
  btc: formatBitcoin,
}

/** Formats by name. Use it where a function cannot be passed as a prop. */
export const formatValue = (
  value: number,
  kind: ValueFormat,
  locale: Locale = 'es',
) => FORMATTERS[kind](value, locale)

const dateCache = new Map<string, Intl.DateTimeFormat>()

/**
 * Costa Rica writes "setiembre" and abbreviates it "set". ICU does not, and
 * its abbreviation differs by version ("sep" in Node, "sept" in Chrome), so
 * both are mapped to keep server and browser output identical. English
 * output passes through untouched.
 */
const costaRicanMonths = (text: string, locale: Locale) =>
  locale === 'es'
    ? text.replace(/septiembre/g, 'setiembre').replace(/\bsept?\b\.?/g, 'set')
    : text.replace(/\bSept\b/g, 'Sep')

const formatDateWith = (
  iso: string,
  options: Intl.DateTimeFormatOptions,
  locale: Locale,
) => {
  const key = `${locale}|${JSON.stringify(options)}`
  const formatter =
    dateCache.get(key) ??
    new Intl.DateTimeFormat(LOCALES[locale], { ...options, timeZone: 'UTC' })
  dateCache.set(key, formatter)
  return costaRicanMonths(formatter.format(new Date(iso)), locale)
}

/** "2026-12-06" → "6 de diciembre de 2026" (es) or "December 6, 2026" (en). */
export const formatDate = (iso: string, locale: Locale = 'es') =>
  formatDateWith(iso, { dateStyle: 'long' }, locale)

/** "2026-12-06" → "dic 2026" (es) or "Dec 2026" (en). */
export const formatMonth = (iso: string, locale: Locale = 'es') =>
  formatDateWith(iso, { month: 'short', year: 'numeric' }, locale)

/** "2026-12" → "diciembre de 2026" (es) or "December 2026" (en). */
export const formatLongMonth = (iso: string, locale: Locale = 'es') =>
  formatDateWith(iso, { month: 'long', year: 'numeric' }, locale)

/** "2026-12-07T20:05:00Z" → "7 de diciembre de 2026 a las 2:05 p. m.", in Costa Rica time. */
export const formatDateTime = (iso: string, locale: Locale = 'es') =>
  costaRicanMonths(
    new Intl.DateTimeFormat(LOCALES[locale], {
      dateStyle: 'long',
      timeStyle: 'short',
      timeZone: TIME_ZONE,
    }).format(new Date(iso)),
    locale,
  )
