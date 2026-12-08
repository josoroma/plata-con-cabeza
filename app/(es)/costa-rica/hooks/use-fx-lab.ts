import { FX_FIELDS, FX_STARTS } from '@/app/(es)/costa-rica/constants'
import { fxView } from '@/app/(es)/costa-rica/utils'
import { useChoice } from '@/hooks/use-choice'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** Colones into dollars on a dated rate, an assumed return, and back at another rate. */
export const useFxLab = () => {
  const start = useChoice(FX_STARTS, 'dic-2023')
  const { values, fields, onReset } = useSliderFields(FX_FIELDS)

  return { start, fields, onReset, ...fxView(start.value, values) }
}
