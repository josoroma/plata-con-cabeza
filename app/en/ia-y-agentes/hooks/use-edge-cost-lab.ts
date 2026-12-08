import { edgeResult } from '@/app/(es)/ia-y-agentes/utils'
import { EDGE_FIELDS } from '@/app/en/ia-y-agentes/constants'
import {
  edgeBars,
  edgeReading,
  edgeStats,
  withBpsDisplay,
} from '@/app/en/ia-y-agentes/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** Daily edge, round-trip cost and trading days in; the year after costs out. */
export const useEdgeCostLab = () => {
  const { values, fields, onReset } = useSliderFields(EDGE_FIELDS)
  const result = edgeResult(values)

  return {
    fields: withBpsDisplay(fields),
    bars: edgeBars(values.edge, values.days),
    stats: edgeStats(result),
    reading: edgeReading(values, result),
    onReset,
  }
}
