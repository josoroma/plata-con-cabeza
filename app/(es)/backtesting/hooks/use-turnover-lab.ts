import {
  CURRENCY_OPTIONS,
  TURNOVER_FIELDS,
} from '@/app/(es)/backtesting/constants'
import { turnoverCaption, turnoverLab } from '@/app/(es)/backtesting/utils'
import { useChoice } from '@/hooks/use-choice'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** Gross edge, round trips and costs in; what is left after costs out. */
export const useTurnoverLab = () => {
  const { values, fields, onReset } = useSliderFields(TURNOVER_FIELDS)
  const currency = useChoice(CURRENCY_OPTIONS, 'dolares')
  const view = turnoverLab(values, currency.value)

  const onStart = () => {
    onReset()
    currency.onChange(['dolares'])
  }

  return {
    fields,
    currency,
    onReset: onStart,
    data: view.data,
    series: view.series,
    stats: view.stats,
    reading: view.reading,
    label: view.label,
    caption: turnoverCaption(),
  }
}
