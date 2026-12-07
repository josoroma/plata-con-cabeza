import { CANDLE_FIELDS } from '@/app/velas/constants'
import { candleGeometry, candleStats, readCandle } from '@/app/velas/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** Four sliders in, one drawn and described candle out. */
export const useCandleBuilder = () => {
  const { values, fields, onReset } = useSliderFields(CANDLE_FIELDS)

  return {
    fields,
    geometry: candleGeometry(values),
    stats: candleStats(values),
    reading: readCandle(values),
    onReset,
  }
}
