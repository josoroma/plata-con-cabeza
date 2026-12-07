import { CURRENCY_FIELDS } from '@/app/portafolio/constants'
import { buildCurrencyLens } from '@/app/portafolio/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

export const useCurrencyLens = () => {
  const { values, fields, onReset } = useSliderFields(CURRENCY_FIELDS)

  return { fields, onReset, ...buildCurrencyLens(values) }
}
