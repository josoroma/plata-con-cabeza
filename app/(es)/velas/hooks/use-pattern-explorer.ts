import { useState } from 'react'

import { PATTERN_FILTERS } from '@/app/(es)/velas/constants'
import type { PatternId } from '@/app/(es)/velas/types'
import {
  buildPatternChips,
  candleCountLabel,
  findPattern,
  patternChartLabel,
  patternScene,
} from '@/app/(es)/velas/utils'
import { useChoice } from '@/hooks/use-choice'

/** Filter by number of candles, pick a pattern, see it drawn and explained. */
export const usePatternExplorer = () => {
  const filter = useChoice(PATTERN_FILTERS, 'todas')
  const [activeId, setActiveId] = useState<PatternId>('martillo')
  const pattern = findPattern(activeId)

  return {
    filter,
    chips: buildPatternChips(filter.value, activeId, setActiveId),
    pattern,
    countLabel: candleCountLabel(pattern.candles),
    scenario: patternScene(activeId),
    chartLabel: patternChartLabel(activeId),
  }
}
