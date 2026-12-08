import { RUNAWAY_INITIAL } from '@/app/(es)/bots-de-trading/constants'
import { useToggleSet } from '@/app/(es)/bots-de-trading/hooks/use-toggle-set'
import {
  runawayChartData,
  simulateRunaway,
} from '@/app/(es)/bots-de-trading/utils'
import {
  REACTION_FIELDS,
  RUNAWAY_CONTROLS,
} from '@/app/en/bots-de-trading/constants'
import {
  runawayAssumptions,
  runawayReading,
  runawayStats,
} from '@/app/en/bots-de-trading/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** Controls on or off, plus how long the person takes to throw the kill switch. */
export const useRunawayLab = () => {
  const controls = useToggleSet(RUNAWAY_CONTROLS, RUNAWAY_INITIAL)
  const reaction = useSliderFields(REACTION_FIELDS)
  const minutes = reaction.values.reaccion

  // The controls are part of the setup, so they go back to the start too.
  const onReset = () => {
    controls.onReset()
    reaction.onReset()
  }

  return {
    items: controls.items,
    fields: reaction.fields,
    data: runawayChartData(controls.state, minutes),
    stats: runawayStats(simulateRunaway(controls.state, minutes)),
    reading: runawayReading(controls.state, minutes),
    assumptions: runawayAssumptions(),
    onReset,
  }
}
