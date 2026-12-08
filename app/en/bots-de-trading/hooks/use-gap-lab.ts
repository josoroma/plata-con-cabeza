import { gapTicks, simulateGap } from '@/app/(es)/bots-de-trading/utils'
import { GAP_FIELDS, GAP_SCENARIOS } from '@/app/en/bots-de-trading/constants'
import {
  gapAssumptions,
  gapChartLabel,
  gapReading,
  gapScenario,
  gapStats,
} from '@/app/en/bots-de-trading/utils'
import { useChoice } from '@/hooks/use-choice'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** Where the stop and the limit sit, and whether the price comes back. */
export const useGapLab = () => {
  const path = useChoice(GAP_SCENARIOS, 'rebota')
  const sliders = useSliderFields(GAP_FIELDS)
  const { stop, distancia } = sliders.values
  const result = simulateGap(gapTicks(path.value), stop, distancia)

  // The path is part of the setup, so it goes back to its start too.
  const onReset = () => {
    sliders.onReset()
    path.onChange(['rebota'])
  }

  return {
    path,
    fields: sliders.fields,
    scenario: gapScenario(path.value, stop, distancia),
    label: gapChartLabel(path.value),
    stats: gapStats(result),
    reading: gapReading(result),
    assumptions: gapAssumptions(),
    onReset,
  }
}
