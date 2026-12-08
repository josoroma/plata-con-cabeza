import { useState } from 'react'

import type { IndexId } from '@/app/(es)/mercados-e-indices/types'
import {
  buildIndexChips,
  compositionExplorer,
} from '@/app/(es)/mercados-e-indices/utils'

/** Pick an index, see what it held on the date of its fact sheet. */
export const useCompositionExplorer = () => {
  const [activeId, setActiveId] = useState<IndexId>('acwi')

  return {
    chips: buildIndexChips(activeId, setActiveId),
    ...compositionExplorer(activeId),
  }
}
