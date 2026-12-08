import {
  LEVERAGE_FIELDS,
  PROTECTION_INITIAL,
  PROTECTION_OPTIONS,
} from '@/app/(es)/gestion-de-riesgo/constants'
import {
  leverageReading,
  leverageRun,
  leverageStats,
  toLeverageInput,
} from '@/app/(es)/gestion-de-riesgo/utils'
import { useChoice } from '@/hooks/use-choice'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** Leverage, the margin floor and balance protection in; the example run out. */
export const useLeverageLab = () => {
  const sliders = useSliderFields(LEVERAGE_FIELDS)
  const protection = useChoice(PROTECTION_OPTIONS, PROTECTION_INITIAL)

  const input = toLeverageInput(sliders.values, protection.value)
  const run = leverageRun(input)

  // The protection toggle is part of the setup, so it goes back to its start too.
  const onReset = () => {
    sliders.onReset()
    protection.onChange([PROTECTION_INITIAL])
  }

  return {
    fields: sliders.fields,
    protection,
    data: run.data,
    stats: leverageStats(sliders.values, run),
    reading: leverageReading(input, run),
    onReset,
  }
}
