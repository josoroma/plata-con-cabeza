import {
  INITIAL_MATURITY,
  SHOCK_FIELDS,
  SHOCK_MATURITIES,
} from '@/app/(es)/bonos/constants'
import { findMaturity, shockView } from '@/app/(es)/bonos/utils'
import { useChoice } from '@/hooks/use-choice'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** A rate move applied at once to bonds of every maturity. */
export const useDurationShock = () => {
  const { values, fields, onReset } = useSliderFields(SHOCK_FIELDS)
  const maturity = useChoice(SHOCK_MATURITIES, INITIAL_MATURITY)

  return {
    fields,
    onReset,
    maturity,
    ...shockView(values, findMaturity(maturity.value)),
  }
}
