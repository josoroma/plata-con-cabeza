import { CURRENCY_FIELDS } from '@/app/en/portafolio/constants'
import { buildCurrencyLens } from '@/app/en/portafolio/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

export const useCurrencyLens = () => {
  const { values, fields, onReset } = useSliderFields(CURRENCY_FIELDS)

  return { fields, onReset, ...buildCurrencyLens(values) }
}
