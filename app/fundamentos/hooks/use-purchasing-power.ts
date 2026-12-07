import { EROSION_FIELDS } from '@/app/fundamentos/constants'
import { erosionView } from '@/app/fundamentos/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** A sum, a number of years and two rates in; what the sum still buys out. */
export const usePurchasingPower = () => {
  const { values, fields, onReset } = useSliderFields(EROSION_FIELDS)

  return { fields, ...erosionView(values), onReset }
}
