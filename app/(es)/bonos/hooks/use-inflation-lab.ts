import { INFLATION_FIELDS } from '@/app/(es)/bonos/constants'
import { inflationView } from '@/app/(es)/bonos/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** An assumed inflation rate decides which 10-year bond ends ahead. */
export const useInflationLab = () => {
  const { values, fields, onReset } = useSliderFields(INFLATION_FIELDS)

  return { fields, onReset, ...inflationView(values) }
}
