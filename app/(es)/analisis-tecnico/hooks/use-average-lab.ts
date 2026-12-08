import {
  AVERAGE_FIELDS,
  AVERAGE_KINDS,
  MARKETS,
} from '@/app/(es)/analisis-tecnico/constants'
import { averageView } from '@/app/(es)/analisis-tecnico/utils'
import { useChoice } from '@/hooks/use-choice'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** Two averages, a market and a cost in; the crossover rule's record out. */
export const useAverageLab = () => {
  const market = useChoice(MARKETS, 'tendencia')
  const kind = useChoice(AVERAGE_KINDS, 'sma')
  const { values, fields, onReset } = useSliderFields(AVERAGE_FIELDS)
  const view = averageView({
    market: market.value,
    kind: kind.value,
    fast: values.fast,
    slow: values.slow,
    cost: values.cost,
  })

  return {
    market,
    kind,
    fields,
    onReset,
    scenario: view.scenario,
    label: view.label,
    stats: view.stats,
    reading: view.reading,
  }
}
