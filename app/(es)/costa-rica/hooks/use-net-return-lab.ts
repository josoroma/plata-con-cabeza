import {
  NET_DOMICILES,
  NET_RETURN_FIELDS,
} from '@/app/(es)/costa-rica/constants'
import { findDomicile, netReturnView } from '@/app/(es)/costa-rica/utils'
import { useChoice } from '@/hooks/use-choice'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** A local dollar CDP against a fund bought abroad, after taxes, fees and wires. */
export const useNetReturnLab = () => {
  const { values, fields, onReset } = useSliderFields(NET_RETURN_FIELDS)
  const domicile = useChoice(NET_DOMICILES, 'eeuu')
  const { withholding } = findDomicile(domicile.value)

  return {
    fields,
    domicile,
    onReset,
    reference: values.amount,
    ...netReturnView({ ...values, dividendWithholding: withholding }),
  }
}
