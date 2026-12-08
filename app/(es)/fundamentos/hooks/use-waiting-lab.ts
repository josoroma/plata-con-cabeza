import { WAITING_FIELDS } from '@/app/(es)/fundamentos/constants'
import { waitingView } from '@/app/(es)/fundamentos/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** The same contribution started today and started some years later. */
export const useWaitingLab = () => {
  const { values, fields, onReset } = useSliderFields(WAITING_FIELDS)

  return { fields, ...waitingView(values), onReset }
}
