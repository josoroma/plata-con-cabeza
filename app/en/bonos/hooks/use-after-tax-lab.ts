import { INITIAL_SCENARIO } from '@/app/(es)/bonos/constants'
import { AFTER_TAX_FIELDS, TAX_SCENARIOS } from '@/app/en/bonos/constants'
import { afterTaxView, findScenario } from '@/app/en/bonos/utils'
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
