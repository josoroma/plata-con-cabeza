import { MARKETS, RSI_FIELDS } from '@/app/(es)/analisis-tecnico/constants'
import { rsiView } from '@/app/(es)/analisis-tecnico/utils'
import { useChoice } from '@/hooks/use-choice'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** The same RSI on a trending and on a ranging series. */
export const useRsiLab = () => {
  const market = useChoice(MARKETS, 'tendencia')
  const { values, fields } = useSliderFields(RSI_FIELDS)
  const view = rsiView(market.value, values.period)

  return {
    market,
    fields,
    scenario: view.scenario,
    label: view.label,
    stats: view.stats,
    reading: view.reading,
  }
}
