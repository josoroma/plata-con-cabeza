import { DCA_INITIAL } from '@/app/(es)/bitcoin-y-cripto/constants'
import { DCA_FIELDS } from '@/app/en/bitcoin-y-cripto/constants'
import {
  dcaChart,
  dcaOptions,
  dcaReading,
  dcaStats,
  findDcaStart,
} from '@/app/en/bitcoin-y-cripto/utils'
import { useChoice } from '@/hooks/use-choice'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** A monthly purchase plan: when it started and how much went in each month. */
export const useDcaSimulator = () => {
  const choice = useChoice(dcaOptions(), DCA_INITIAL)
  const { values, fields } = useSliderFields(DCA_FIELDS)
  const start = findDcaStart(choice.value)

  return {
    ...choice,
    fields,
    data: dcaChart(),
    stats: dcaStats(start, values.monthly),
    reading: dcaReading(start),
  }
}
