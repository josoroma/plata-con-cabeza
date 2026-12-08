import { IMPACT_FIELDS } from '@/app/(es)/bitcoin-y-cripto/constants'
import { impactReading, impactStats } from '@/app/(es)/bitcoin-y-cripto/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** What a fall in bitcoin does to a portfolio that holds some of it. */
export const useAllocationImpact = () => {
  const { values, fields } = useSliderFields(IMPACT_FIELDS)

  return {
    fields,
    stats: impactStats(values),
    reading: impactReading(values),
  }
}
