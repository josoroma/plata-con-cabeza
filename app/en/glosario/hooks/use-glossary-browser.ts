import { useState } from 'react'
import type { ChangeEvent } from 'react'

import { filterTerms, groupTerms, letterLinks } from '@/app/(es)/glosario/utils'
import { termSummary } from '@/app/en/glosario/utils'
import type { TermEntry } from '@/lib/registry/types'

/** Search and letter index for the English glossary. */
export const useGlossaryBrowser = (entries: TermEntry[]) => {
  const [query, setQuery] = useState('')
  const results = filterTerms(entries, query)
  const groups = groupTerms(results)

  return {
    query,
    groups,
    letters: letterLinks(groups),
    summary: termSummary(results.length, entries.length),
    isEmpty: results.length === 0,
    onQueryChange: (event: ChangeEvent<HTMLInputElement>) =>
      setQuery(event.target.value),
    onClear: () => setQuery(''),
  }
}
