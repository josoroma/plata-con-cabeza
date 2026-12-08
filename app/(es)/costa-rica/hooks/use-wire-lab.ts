import { WIRE_FIELDS } from '@/app/(es)/costa-rica/constants'
import { wireView } from '@/app/(es)/costa-rica/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** A yearly amount and how many wires carry it, against the bank's fee schedule. */
export const useWireLab = () => {
  const { values, fields, onReset } = useSliderFields(WIRE_FIELDS)

  return { fields, onReset, ...wireView(values) }
}
