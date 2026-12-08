import { CURRENCY_FIELDS } from '@/app/(es)/portafolio/constants'
import { buildCurrencyLens } from '@/app/(es)/portafolio/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

export const useCurrencyLens = () => {
  const { values, fields, onReset } = useSliderFields(CURRENCY_FIELDS)

  return { fields, onReset, ...buildCurrencyLens(values) }
}
