import { useState } from 'react'

import { INITIAL_RATING } from '@/app/(es)/bonos/constants'
import { ratingDetail, ratingRows } from '@/app/(es)/bonos/utils'

/** The rating scale as chips; the chosen notch is explained below it. */
export const useRatingLadder = () => {
  const [activeId, setActiveId] = useState<string>(INITIAL_RATING)

  return { rows: ratingRows(activeId, setActiveId), ...ratingDetail(activeId) }
}
