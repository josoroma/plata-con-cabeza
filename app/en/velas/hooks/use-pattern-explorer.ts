import { useState } from 'react'

import type { PatternId } from '@/app/(es)/velas/types'
import { patternScene } from '@/app/(es)/velas/utils'
import { BIAS_LABELS, PATTERN_FILTERS } from '@/app/en/velas/constants'
import {
  buildPatternChips,
  candleCountLabel,
  findPattern,
  patternChartLabel,
  spanishName,
} from '@/app/en/velas/utils'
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
    biasLabel: BIAS_LABELS[pattern.bias],
    spanishName: spanishName(activeId),
    countLabel: candleCountLabel(pattern.candles),
    scenario: patternScene(activeId),
    chartLabel: patternChartLabel(activeId),
  }
}
