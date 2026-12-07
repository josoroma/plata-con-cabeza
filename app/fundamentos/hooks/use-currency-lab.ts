import { CURRENCY_FIELDS } from '@/app/fundamentos/constants'
import { currencyView } from '@/app/fundamentos/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** Dollars bought on four real dates, sold at the rate the reader picks. */
export const useCurrencyLab = () => {
  const { values, fields, onReset } = useSliderFields(CURRENCY_FIELDS)

  return { fields, ...currencyView(values), onReset }
}
