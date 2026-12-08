import {
  AFTER_TAX_FIELDS,
  INITIAL_SCENARIO,
  TAX_SCENARIOS,
} from '@/app/(es)/bonos/constants'
import { afterTaxView, findScenario } from '@/app/(es)/bonos/utils'
import { useChoice } from '@/hooks/use-choice'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** A dollar CDP and a Treasury bill, compared after tax and costs. */
export const useAfterTaxLab = () => {
  const { values, fields, onReset } = useSliderFields(AFTER_TAX_FIELDS)
  const scenario = useChoice(TAX_SCENARIOS, INITIAL_SCENARIO)
  const option = findScenario(scenario.value)

  return {
    fields,
    onReset,
    scenario,
    scenarioNote: option.note,
    ...afterTaxView(values, option),
  }
}
