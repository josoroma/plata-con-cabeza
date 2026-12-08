import { useMemo } from 'react'

import {
  PAIRS_FIELDS,
  PAIRS_REGIMES,
} from '@/app/(es)/reversion-y-pares/constants'
import { pairsCaption, pairsView } from '@/app/(es)/reversion-y-pares/utils'
import { useChoice } from '@/hooks/use-choice'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** A pairs rule on two synthetic stocks: thresholds and whether the relationship holds. */
export const usePairsSimulator = () => {
  const { values, fields, onReset } = useSliderFields(PAIRS_FIELDS)
  const regime = useChoice(PAIRS_REGIMES, 'estable')
  // The chart rebuilds when its scenario changes identity, so keep it stable between renders.
  const view = useMemo(
    () => pairsView(values, regime.value),
    [values, regime.value],
  )

  return {
    fields,
    onReset,
    regime,
    scenario: view.scenario,
    stats: view.stats,
    reading: view.reading,
    label: view.label,
    caption: pairsCaption(),
  }
}
