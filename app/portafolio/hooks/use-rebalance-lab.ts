import {
  DRIFT_FIELDS,
  EQUITY_OPTIONS,
  MIX_EXAMPLE,
} from '@/app/portafolio/constants'
import { buildDrift, percentText, withDisplays } from '@/app/portafolio/utils'
import { useChoice } from '@/hooks/use-choice'
import { useSliderFields } from '@/hooks/use-slider-fields'

export const useRebalanceLab = () => {
  const { values, fields } = useSliderFields(DRIFT_FIELDS)
  const equity = useChoice(EQUITY_OPTIONS, MIX_EXAMPLE.equity)

  return {
    equity,
    fields: withDisplays(fields, { target: percentText }),
    ...buildDrift({
      target: values.target,
      equity: equity.value,
      start: values.start,
    }),
  }
}
