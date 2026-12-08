import { EXPECTANCY_FIELDS } from '@/app/(es)/estrategias/constants'
import {
  expectancyCaption,
  expectancyLabel,
  expectancyReading,
  expectancyResult,
  expectancyStats,
} from '@/app/(es)/estrategias/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** Win rate, sizes and cost in; expectancy and a fan of seeded accounts out. */
export const useExpectancyLab = () => {
  const { values, fields, onReset } = useSliderFields(EXPECTANCY_FIELDS)
  const result = expectancyResult(values)

  return {
    fields,
    onReset,
    data: result.data,
    series: result.series,
    stats: expectancyStats(values, result),
    reading: expectancyReading(values, result),
    label: expectancyLabel(values),
    caption: expectancyCaption(),
  }
}
