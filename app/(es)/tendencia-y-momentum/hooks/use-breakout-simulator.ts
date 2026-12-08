import {
  BREAKOUT_FIELDS,
  BREAKOUT_SERIES,
} from '@/app/(es)/tendencia-y-momentum/constants'
import { breakoutView } from '@/app/(es)/tendencia-y-momentum/utils'
import { useChoice } from '@/hooks/use-choice'
import { useSliderFields } from '@/hooks/use-slider-fields'

/**
 * A channel breakout on one of two example series. The view is cached per
 * setting in utils, so the candle chart only rebuilds when a control moves.
 */
export const useBreakoutSimulator = () => {
  const series = useChoice(BREAKOUT_SERIES, 'tendencia')
  const { values, fields, onReset } = useSliderFields(BREAKOUT_FIELDS)
  const view = breakoutView(series.value, values.entry, values.exit)

  return {
    series,
    fields,
    onReset,
    description: view.description,
    scenario: view.scenario,
    tradeData: view.tradeData,
    stats: view.stats,
    reading: view.reading,
    label: view.label,
    tradeLabel: view.tradeLabel,
  }
}
