import {
  CAP_EQUAL_VALUE,
  CAP_FIELDS,
} from '@/app/(es)/mercados-e-indices/constants'
import { capWeightLab } from '@/app/(es)/mercados-e-indices/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** Six market values in, the weights and the index return out. */
export const useCapWeightLab = () => {
  const { values, fields, onReset } = useSliderFields(CAP_FIELDS)

  // Each field updates from the previous state, so the calls add up.
  const onEqualise = () =>
    fields.forEach((field) => field.onChange(CAP_EQUAL_VALUE))

  return { fields, ...capWeightLab(values), onReset, onEqualise }
}
