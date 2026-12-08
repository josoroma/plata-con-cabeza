import { withDisplays } from '@/app/(es)/portafolio/utils'
import { DIAL_FIELDS, EQUITY_OPTIONS } from '@/app/en/portafolio/constants'
import { buildDial, percentText } from '@/app/en/portafolio/utils'
import { useChoice } from '@/hooks/use-choice'
import { useSliderFields } from '@/hooks/use-slider-fields'

export const useStockBondDial = () => {
  const { values, fields } = useSliderFields(DIAL_FIELDS)
  const equity = useChoice(EQUITY_OPTIONS, 'sp500')

  return {
    equity,
    fields: withDisplays(fields, { shares: percentText }),
    ...buildDial(values.shares, equity.value),
  }
}
