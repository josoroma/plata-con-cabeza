import { PRICE_FIELDS } from '@/app/(es)/bonos/constants'
import { priceLabView } from '@/app/(es)/bonos/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** Coupon, years and market yield in; price, seesaw and reading out. */
export const usePriceLab = () => {
  const { values, fields, onReset } = useSliderFields(PRICE_FIELDS)

  return { fields, onReset, ...priceLabView(values) }
}
