import {
  ESTATE_DOMICILES,
  ESTATE_FIELDS,
} from '@/app/(es)/costa-rica/constants'
import { estateView } from '@/app/(es)/costa-rica/utils'
import { useChoice } from '@/hooks/use-choice'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** A balance in one ETF and the fund's domicile, against the US estate tax. */
export const useEstateLab = () => {
  const { values, fields } = useSliderFields(ESTATE_FIELDS)
  const domicile = useChoice(ESTATE_DOMICILES, 'eeuu')

  return {
    field: fields[0],
    domicile,
    ...estateView(values.balance, domicile.value),
  }
}
