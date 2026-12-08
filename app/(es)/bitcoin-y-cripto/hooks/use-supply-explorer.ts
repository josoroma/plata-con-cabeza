import { SUPPLY_FIELDS } from '@/app/(es)/bitcoin-y-cripto/constants'
import {
  supplyCurve,
  supplyPoint,
  supplyReading,
  supplyStats,
} from '@/app/(es)/bitcoin-y-cripto/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** A year in, the state of the issuance schedule out. */
export const useSupplyExplorer = () => {
  const { values, fields } = useSliderFields(SUPPLY_FIELDS)

  return {
    fields,
    data: supplyCurve(),
    reference: supplyPoint(values.year).supply,
    stats: supplyStats(values.year),
    reading: supplyReading(values.year),
  }
}
