import { useState } from 'react'

import { OVERFIT_FIELDS } from '@/app/(es)/backtesting/constants'
import { overfitCaption, overfitLab } from '@/app/(es)/backtesting/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** Variants with no edge, years of data and an advertised Sharpe in; the best variant before and after out. */
export const useOverfitLab = () => {
  const { values, fields, onReset } = useSliderFields(OVERFIT_FIELDS)
  const [sample, setSample] = useState(0)
  const view = overfitLab(values, sample)

  const onSearch = () => setSample((current) => current + 1)

  const onStart = () => {
    onReset()
    setSample(0)
  }

  return {
    fields,
    onSearch,
    onReset: onStart,
    data: view.data,
    series: view.series,
    stats: view.stats,
    reading: view.reading,
    label: view.label,
    caption: overfitCaption(),
  }
}
