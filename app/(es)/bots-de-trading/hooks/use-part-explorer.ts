import { useState } from 'react'

import type { BotPartId } from '@/app/(es)/bots-de-trading/types'
import { buildPartChips, findPart } from '@/app/(es)/bots-de-trading/utils'

/** Pick one part of the chain and read what it does, how it fails and what limits the damage. */
export const usePartExplorer = () => {
  const [activeId, setActiveId] = useState<BotPartId>('datos')

  return {
    chips: buildPartChips(activeId, setActiveId),
    part: findPart(activeId),
  }
}
