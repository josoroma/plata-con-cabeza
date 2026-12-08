import { useState } from 'react'

import { arbitragePath } from '@/app/(es)/etfs/utils'
import { ARBITRAGE_FIELDS } from '@/app/en/etfs/constants'
import { arbitrageView } from '@/app/en/etfs/utils'
import type { SliderValue } from '@/lib/controls/types'
import { useSliderFields } from '@/hooks/use-slider-fields'

/**
 * A premium or discount that arbitrage closes one round at a time. Moving a
 * slider starts a new path, so it also sends the demo back to round zero.
 */
export const useArbitrageDemo = () => {
  const slider = useSliderFields(ARBITRAGE_FIELDS)
  const [step, setStep] = useState(0)
  const path = arbitragePath(slider.values)
  const view = arbitrageView(path, step, slider.values.cost)

  const fields = slider.fields.map((field) => ({
    ...field,
    onChange: (next: SliderValue) => {
      setStep(0)
      field.onChange(next)
    },
  }))

  const onNext = () =>
    setStep((current) => Math.min(current + 1, path.length - 1))

  const onRestart = () => setStep(0)

  const onReset = () => {
    setStep(0)
    slider.onReset()
  }

  return { fields, ...view, onNext, onRestart, onReset }
}
