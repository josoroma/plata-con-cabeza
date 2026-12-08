import { formatDate, formatLongMonth } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { localizePath } from '@/lib/i18n/utils'
import { withBasePath } from '@/lib/site/utils'
import type { Source } from '@/lib/sources/types'

/** A plain <a>, not next/link, so it needs the base path itself. */
export const citeHref = (source: Source, locale: Locale = 'es') =>
  withBasePath(`${localizePath('/fuentes', locale)}/#${source.id}`)

/** "BCCR 2026" */
export const citeLabel = (source: Source) =>
  `${source.short} ${source.published.slice(0, 4)}`

/** Accepts YYYY, YYYY-MM or YYYY-MM-DD and writes it out in the reader's language. */
export const formatPublished = (published: string, locale: Locale = 'es') => {
  const [, month, day] = published.split('-')
  if (day) return formatDate(published, locale)
  if (month) return formatLongMonth(`${published}-01`, locale)
  return published
}

/** The period after a title, left out when the title already ends a sentence. */
export const titleStop = (title: string) => (/[.?!…]$/.test(title) ? '' : '.')
