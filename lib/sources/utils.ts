import { formatDate } from '@/lib/format/utils'
import { withBasePath } from '@/lib/site/utils'
import type { Source } from '@/lib/sources/types'

const MONTHS = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'setiembre',
  'octubre',
  'noviembre',
  'diciembre',
]

/** A plain <a>, not next/link, so it needs the base path itself. */
export const citeHref = (source: Source) =>
  withBasePath(`/fuentes/#${source.id}`)

/** "BCCR 2026" */
export const citeLabel = (source: Source) =>
  `${source.short} ${source.published.slice(0, 4)}`

/** Accepts YYYY, YYYY-MM or YYYY-MM-DD and writes it out in Spanish. */
export const formatPublished = (published: string) => {
  const [year, month, day] = published.split('-')
  if (day) return formatDate(published)
  if (month) return `${MONTHS[Number(month) - 1]} de ${year}`
  return year
}

/** The period after a title, left out when the title already ends a sentence. */
export const titleStop = (title: string) => (/[.?!…]$/.test(title) ? '' : '.')
