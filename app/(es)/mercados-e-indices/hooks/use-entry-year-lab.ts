import {
  ENTRY_FIELDS,
  SCALE_OPTIONS,
} from '@/app/(es)/mercados-e-indices/constants'
import { entryLegend, entryYearLab } from '@/app/(es)/mercados-e-indices/utils'
import { useChoice } from '@/hooks/use-choice'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** One slider for the entry year and one toggle for the chart's scale. */
export const useEntryYearLab = () => {
  const { values, fields } = useSliderFields(ENTRY_FIELDS)
  const scale = useChoice(SCALE_OPTIONS, 'lineal')
  const [field] = fields

  return {
    field,
    scale,
    isLog: scale.value === 'log',
    legend: entryLegend(),
    ...entryYearLab(values.start),
  }
}
