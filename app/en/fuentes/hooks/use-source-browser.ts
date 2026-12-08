import { useState } from 'react'
import type { ChangeEvent } from 'react'

import { ALL_PAGES } from '@/app/(es)/fuentes/constants'
import { filterSources } from '@/app/(es)/fuentes/utils'
import { pageOptions, sourceSummary } from '@/app/en/fuentes/utils'
import type { SourceEntry } from '@/lib/registry/types'

/** Search and lesson filter for the English list of sources. */
export const useSourceBrowser = (entries: SourceEntry[]) => {
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(ALL_PAGES)
  const results = filterSources(entries, query, page)

  return {
    query,
    page,
    options: pageOptions(entries),
    results,
    summary: sourceSummary(results.length, entries.length),
    isEmpty: results.length === 0,
    onQueryChange: (event: ChangeEvent<HTMLInputElement>) =>
      setQuery(event.target.value),
    onPageChange: (event: ChangeEvent<HTMLSelectElement>) =>
      setPage(event.target.value),
    onClear: () => {
      setQuery('')
      setPage(ALL_PAGES)
    },
  }
}
