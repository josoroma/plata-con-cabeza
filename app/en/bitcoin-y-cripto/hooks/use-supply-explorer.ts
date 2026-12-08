import { supplyCurve, supplyPoint } from '@/app/(es)/bitcoin-y-cripto/utils'
import { SUPPLY_FIELDS } from '@/app/en/bitcoin-y-cripto/constants'
import { supplyReading, supplyStats } from '@/app/en/bitcoin-y-cripto/utils'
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
