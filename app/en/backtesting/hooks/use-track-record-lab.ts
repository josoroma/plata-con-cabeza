import { CONFIDENCE_OPTIONS } from '@/app/(es)/backtesting/constants'
import { FREQUENCY_OPTIONS, TRACK_FIELDS } from '@/app/en/backtesting/constants'
import { trackCaption, trackRecordLab } from '@/app/en/backtesting/utils'
import { useChoice } from '@/hooks/use-choice'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** A Sharpe ratio, the shape of the returns and the data frequency in; the history it needs out. */
export const useTrackRecordLab = () => {
  const { values, fields, onReset } = useSliderFields(TRACK_FIELDS)
  const frequency = useChoice(FREQUENCY_OPTIONS, 'diaria')
  const confidence = useChoice(CONFIDENCE_OPTIONS, '95')
  const view = trackRecordLab(values, frequency.value, confidence.value)

  const onStart = () => {
    onReset()
    frequency.onChange(['diaria'])
    confidence.onChange(['95'])
  }

  return {
    fields,
    frequency,
    confidence,
    onReset: onStart,
    data: view.data,
    series: view.series,
    stats: view.stats,
    reading: view.reading,
    label: view.label,
    caption: trackCaption(),
  }
}
