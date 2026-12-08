import { GROWTH_FIELDS } from '@/app/en/fundamentos/constants'
import { growthView } from '@/app/en/fundamentos/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** A savings plan with an assumed return, projected year by year. */
export const useGrowthSimulator = () => {
  const { values, fields, onReset } = useSliderFields(GROWTH_FIELDS)

  return { fields, ...growthView(values), onReset }
}
