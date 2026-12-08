import { useState } from 'react'

import {
  STREAK_FIELDS,
  STREAK_VIEWS,
} from '@/app/(es)/gestion-de-riesgo/constants'
import { streakPanel } from '@/app/(es)/gestion-de-riesgo/utils'
import { useChoice } from '@/hooks/use-choice'
import { useSliderFields } from '@/hooks/use-slider-fields'

/**
 * The method's settings and a view in; seeded runs out. "Otra muestra" moves
 * to the next seed, so every draw can be repeated.
 */
export const useStreakSimulator = () => {
  const sliders = useSliderFields(STREAK_FIELDS)
  const view = useChoice(STREAK_VIEWS, 'abanico')
  const [sample, setSample] = useState(0)

  const onResample = () => setSample((current) => current + 1)

  const onReset = () => {
    sliders.onReset()
    setSample(0)
  }

  return {
    fields: sliders.fields,
    view,
    panel: streakPanel(view.value, sliders.values, sample),
    onResample,
    onReset,
  }
}
