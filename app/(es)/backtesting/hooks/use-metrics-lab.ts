import { useState } from 'react'

import { METRICS_FIELDS } from '@/app/(es)/backtesting/constants'
import { metricsCaption, metricsLab } from '@/app/(es)/backtesting/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** A true edge, its noise and the number of trades in; one sample's report out. */
export const useMetricsLab = () => {
  const { values, fields, onReset } = useSliderFields(METRICS_FIELDS)
  const [sample, setSample] = useState(0)
  const view = metricsLab(values, sample)

  const onSample = () => setSample((current) => current + 1)

  const onStart = () => {
    onReset()
    setSample(0)
  }

  return {
    fields,
    onSample,
    onReset: onStart,
    data: view.data,
    series: view.series,
    stats: view.stats,
    reading: view.reading,
    label: view.label,
    caption: metricsCaption(),
  }
}
