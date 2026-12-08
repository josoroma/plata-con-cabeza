import { useMemo } from 'react'

import {
  REVERSION_FIELDS,
  REVERSION_REGIMES,
} from '@/app/(es)/reversion-y-pares/constants'
import {
  reversionCaption,
  reversionView,
} from '@/app/(es)/reversion-y-pares/utils'
import { useChoice } from '@/hooks/use-choice'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** A reversion rule on one synthetic price: thresholds, cost and the kind of market. */
export const useReversionLab = () => {
  const { values, fields, onReset } = useSliderFields(REVERSION_FIELDS)
  const regime = useChoice(REVERSION_REGIMES, 'resorte')
  // The chart rebuilds when its scenario changes identity, so keep it stable between renders.
  const view = useMemo(
    () => reversionView(values, regime.value),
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
    caption: reversionCaption(),
  }
}
