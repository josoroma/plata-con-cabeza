import { FEE_FIELDS } from '@/app/(es)/etfs/constants'
import { feeDragView } from '@/app/(es)/etfs/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** Two funds with the same assumed gross return and different yearly fees. */
export const useFeeDrag = () => {
  const { values, fields, onReset } = useSliderFields(FEE_FIELDS)

  return { fields, ...feeDragView(values), onReset }
}
