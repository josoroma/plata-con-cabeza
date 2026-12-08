import { useState } from 'react'

import type { Weights } from '@/app/(es)/portafolio/types'
import { setWeight } from '@/app/(es)/portafolio/utils'
import { INITIAL_PRESET } from '@/app/en/portafolio/constants'
import { buildMix, presetChips, weightFields } from '@/app/en/portafolio/utils'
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
