import { COST_FIELDS } from '@/app/en/bitcoin-y-cripto/constants'
import { costReading, costStats } from '@/app/en/bitcoin-y-cripto/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** The full cost of turning colones into bitcoin in a wallet. */
export const usePurchaseCost = () => {
  const { values, fields } = useSliderFields(COST_FIELDS)

  return {
    fields,
    stats: costStats(values),
    reading: costReading(values),
  }
}
