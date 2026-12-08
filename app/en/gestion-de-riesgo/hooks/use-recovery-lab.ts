import { recoveryPath } from '@/app/(es)/gestion-de-riesgo/utils'
import { RECOVERY_FIELDS } from '@/app/en/gestion-de-riesgo/constants'
import {
  recoveryBars,
  recoveryReading,
  recoveryStats,
} from '@/app/en/gestion-de-riesgo/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** A loss and an assumed return in; the gain and the years to get back out. */
export const useRecoveryLab = () => {
  const { values, fields } = useSliderFields(RECOVERY_FIELDS)

  return {
    fields,
    bars: recoveryBars(values.loss),
    path: recoveryPath(values),
    stats: recoveryStats(values),
    reading: recoveryReading(values),
  }
}
