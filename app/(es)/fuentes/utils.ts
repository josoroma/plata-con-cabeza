import { ALL_PAGES, ALL_PAGES_LABEL } from '@/app/(es)/fuentes/constants'
import type { ChoiceOption } from '@/lib/controls/types'
import { formatDate, formatNumber } from '@/lib/format/utils'
import type { PageLink, SourceEntry } from '@/lib/registry/types'
import { searchKey } from '@/lib/registry/utils'
import { formatPublished } from '@/lib/sources/utils'

export const sourceText = (entry: SourceEntry) =>
  searchKey(
    [entry.short, entry.title, entry.publisher, entry.note ?? ''].join(' '),
  )

export const filterSources = (
  entries: SourceEntry[],
  query: string,
  page: string,
) => {
  const key = searchKey(query.trim())
  return entries.filter(
    (entry) =>
      (page === ALL_PAGES || entry.pages.some((link) => link.slug === page)) &&
      (key === '' || sourceText(entry).includes(key)),
  )
}

export const pageLabel = (link: PageLink) =>
  link.number ? `${link.number} · ${link.title}` : link.title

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
    ? `${formatNumber(total)} fuentes`
    : `${formatNumber(shown)} de ${formatNumber(total)} fuentes`

export const sourceDates = (entry: SourceEntry) =>
  `${formatPublished(entry.published)}. Consultada el ${formatDate(entry.accessed)}.`
