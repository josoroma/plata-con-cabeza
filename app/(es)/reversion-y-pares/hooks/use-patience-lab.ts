import { PATIENCE_FIELDS } from '@/app/(es)/reversion-y-pares/constants'
import {
  patienceCurve,
  patienceReading,
  patienceStats,
} from '@/app/(es)/reversion-y-pares/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** An assumed premium and volatility in; the chance of still being behind after each year out. */
export const usePatienceLab = () => {
  const { values, fields, onReset } = useSliderFields(PATIENCE_FIELDS)

  return {
    fields,
    onReset,
    curve: patienceCurve(values),
    stats: patienceStats(values),
    reading: patienceReading(values),
  }
}
