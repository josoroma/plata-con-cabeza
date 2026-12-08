import { kellyCurve } from '@/app/(es)/gestion-de-riesgo/utils'
import { KELLY_FIELDS } from '@/app/en/gestion-de-riesgo/constants'
import { kellyReading, kellyStats } from '@/app/en/gestion-de-riesgo/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** Win rate and payoff in; the growth curve, Kelly and half Kelly out. */
export const useKellyLab = () => {
  const { values, fields } = useSliderFields(KELLY_FIELDS)

  return {
    fields,
    data: kellyCurve(values),
    stats: kellyStats(values),
    reading: kellyReading(values),
  }
}
