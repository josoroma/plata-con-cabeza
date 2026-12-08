import { MIX_EXAMPLE } from '@/app/(es)/portafolio/constants'
import { withDisplays } from '@/app/(es)/portafolio/utils'
import { DRIFT_FIELDS, EQUITY_OPTIONS } from '@/app/en/portafolio/constants'
import { buildDrift, percentText } from '@/app/en/portafolio/utils'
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
