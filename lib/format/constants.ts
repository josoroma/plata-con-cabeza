import type { Locale } from '@/lib/i18n/types'

/** Number and date locale of each edition. */
export const LOCALES: Record<Locale, string> = { es: 'es-CR', en: 'en-US' }
export const LOCALE = LOCALES.es
export const TIME_ZONE = 'America/Costa_Rica'
/** Typographic minus, so negative numbers line up with positive ones. */
export const MINUS = '−'
