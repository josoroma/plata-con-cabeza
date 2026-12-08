import { ALL_PAGES } from '@/app/(es)/fuentes/constants'
import { pageLabel } from '@/app/(es)/fuentes/utils'
import { ALL_PAGES_LABEL } from '@/app/en/fuentes/constants'
import type { ChoiceOption } from '@/lib/controls/types'
import { formatDate, formatNumber } from '@/lib/format-en/utils'
import type { PageLink, SourceEntry } from '@/lib/registry/types'
import { formatPublished } from '@/lib/sources/utils'

/** One option per page that cites something, in course order. */
export const pageOptions = (entries: SourceEntry[]): ChoiceOption[] => {
  const links = new Map<string, PageLink>()
  entries.forEach((entry) =>
    entry.pages.forEach((link) => links.set(link.slug, link)),
  )
  const ordered = [...links.values()].sort((a, b) =>
    a.number.localeCompare(b.number),
  )
  return [
    { value: ALL_PAGES, label: ALL_PAGES_LABEL },
    ...ordered.map((link) => ({ value: link.slug, label: pageLabel(link) })),
  ]
}

export const sourceSummary = (shown: number, total: number) =>
  shown === total
    ? `${formatNumber(total)} sources`
    : `${formatNumber(shown)} of ${formatNumber(total)} sources`

export const sourceDates = (entry: SourceEntry) =>
  `${formatPublished(entry.published, 'en')}. Accessed ${formatDate(entry.accessed)}.`
