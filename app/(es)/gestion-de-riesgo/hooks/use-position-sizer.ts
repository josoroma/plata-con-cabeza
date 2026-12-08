import { useState } from 'react'

import { CURRENCIES, SIZER_RISK } from '@/app/(es)/gestion-de-riesgo/constants'
import type { ChangeSizerField } from '@/app/(es)/gestion-de-riesgo/types'
import {
  buildSizerFields,
  findCurrency,
  positionSize,
  sizerDefaults,
  sizerReading,
  sizerStats,
  sizerWarning,
  toPositionInput,
  updateSizerInputs,
} from '@/app/(es)/gestion-de-riesgo/utils'
import { useChoice } from '@/hooks/use-choice'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** Account, prices and risk in; units, money at risk and a warning out. */
export const usePositionSizer = () => {
  const currency = useChoice(CURRENCIES, 'dollars')
  const risk = useSliderFields(SIZER_RISK)
  const [inputs, setInputs] = useState(sizerDefaults)

  const active = findCurrency(currency.value)
  const typed = inputs[currency.value]
  const input = toPositionInput(typed, risk.values.risk)
  const size = positionSize(input)

  const onChange: ChangeSizerField = (field, value) =>
    setInputs((current) =>
      updateSizerInputs(current, currency.value, field, value),
    )

  const onReset = () => {
    risk.onReset()
    setInputs(sizerDefaults())
  }

  return {
    currency,
    riskFields: risk.fields,
    fields: buildSizerFields(typed, active, onChange),
    stats: sizerStats(size, active.format),
    warning: sizerWarning(size, input, active.format),
    reading: sizerReading(size, input, active.format),
    onReset,
  }
}
