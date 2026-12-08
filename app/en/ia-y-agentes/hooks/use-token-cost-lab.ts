import { MODEL_OPTIONS } from '@/app/(es)/ia-y-agentes/constants'
import { tokenBars, tokenCost } from '@/app/(es)/ia-y-agentes/utils'
import { CACHE_OPTIONS, TOKEN_FIELDS } from '@/app/en/ia-y-agentes/constants'
import {
  costFacts,
  tokenReading,
  tokenStats,
} from '@/app/en/ia-y-agentes/utils'
import { useChoice } from '@/hooks/use-choice'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** Runs, tokens, model and cache in; the monthly bill and its share of the account out. */
export const useTokenCostLab = () => {
  const { values, fields, onReset } = useSliderFields(TOKEN_FIELDS)
  const model = useChoice(MODEL_OPTIONS, 'sonnet')
  const cache = useChoice(CACHE_OPTIONS, 'con-cache')
  const cost = tokenCost(model.value, values, cache.value)

  return {
    fields,
    model,
    cache,
    bars: tokenBars(values, cache.value, model.value),
    stats: tokenStats(cost),
    reading: tokenReading(model.value, cache.value, values, cost),
    facts: costFacts(),
    onReset,
  }
}
