import { useState } from 'react'

import { INITIAL_PRESET } from '@/app/(es)/portafolio/constants'
import type { Weights } from '@/app/(es)/portafolio/types'
import {
  buildMix,
  presetChips,
  setWeight,
  weightFields,
} from '@/app/(es)/portafolio/utils'
import type { AssetKey } from '@/lib/data/types'

/** Seven weights that always add up to 100, and what that mix did. */
export const useAllocationBuilder = () => {
  const [weights, setWeights] = useState<Weights>(INITIAL_PRESET.weights)

  const onChange = (key: AssetKey, value: number) =>
    setWeights((current) => setWeight(current, key, value))

  return {
    fields: weightFields(weights, onChange),
    presets: presetChips(weights, setWeights),
    ...buildMix(weights),
  }
}
