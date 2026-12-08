import { FREQUENCY_FIELDS } from '@/app/(es)/estrategias/constants'
import {
  frequencyBars,
  frequencyCaption,
  frequencyLabel,
  frequencyReading,
  frequencyStats,
} from '@/app/(es)/estrategias/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** Trades, commission, spread and account in; the yearly cost of trading out. */
export const useCostLab = () => {
  const { values, fields, onReset } = useSliderFields(FREQUENCY_FIELDS)

  return {
    fields,
    onReset,
    bars: frequencyBars(values),
    stats: frequencyStats(values),
    reading: frequencyReading(values),
    label: frequencyLabel(values),
    caption: frequencyCaption(),
  }
}
