import { useMemo } from 'react'

import { VOLATILITY_FIELDS } from '@/app/(es)/tendencia-y-momentum/constants'
import {
  volatilityCaption,
  volatilityView,
} from '@/app/(es)/tendencia-y-momentum/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** The same returns held at a fixed size and at a size set by recent volatility. */
export const useVolatilityLab = () => {
  const { values, fields, onReset } = useSliderFields(VOLATILITY_FIELDS)
  const view = useMemo(
    () => volatilityView(values.target, values.window),
    [values.target, values.window],
  )

  return {
    fields,
    onReset,
    caption: volatilityCaption(),
    equity: view.equity,
    drawdown: view.drawdown,
    stats: view.stats,
    reading: view.reading,
    equityLabel: view.equityLabel,
    drawdownLabel: view.drawdownLabel,
  }
}
