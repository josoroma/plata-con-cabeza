import { carryCurve } from '@/app/(es)/reversion-y-pares/utils'
import { CARRY_FIELDS } from '@/app/en/reversion-y-pares/constants'
import {
  carryAssumptions,
  carryReading,
  carryStats,
} from '@/app/en/reversion-y-pares/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** A year of savings in colones against a year in dollars, counted in colones. */
export const useCarryLab = () => {
  const { values, fields, onReset } = useSliderFields(CARRY_FIELDS)

  return {
    fields,
    onReset,
    curve: carryCurve(values),
    stats: carryStats(values),
    reading: carryReading(values),
    assumptions: carryAssumptions(),
    deposited: values.amount,
  }
}
