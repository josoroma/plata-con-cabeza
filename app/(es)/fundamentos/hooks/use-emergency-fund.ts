import { EMERGENCY_FIELDS } from '@/app/(es)/fundamentos/constants'
import { emergencyView } from '@/app/(es)/fundamentos/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** Monthly expenses and savings in; the fund's target, gap and timeline out. */
export const useEmergencyFund = () => {
  const { values, fields, onReset } = useSliderFields(EMERGENCY_FIELDS)

  return { fields, ...emergencyView(values), onReset }
}
