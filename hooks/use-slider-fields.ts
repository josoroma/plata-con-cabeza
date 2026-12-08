import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import type { SliderDefinition, SliderValue } from '@/lib/controls/types'
import { firstValue, initialValues } from '@/lib/controls/utils'
import { formatValue } from '@/lib/format/utils'

/**
 * State for a group of sliders. Returns the current values by id, plus one
 * ready-to-spread field per slider with its display text and bound handler.
 */
export const useSliderFields = <Id extends string>(
  definitions: SliderDefinition<Id>[],
) => {
  const [values, setValues] = useState(() => initialValues(definitions))
  const locale = useLocale()

  const fields = definitions.map((definition) => ({
    id: definition.id,
    label: definition.label,
    min: definition.min,
    max: definition.max,
    step: definition.step,
    value: values[definition.id],
    display: formatValue(values[definition.id], definition.format, locale),
    onChange: (next: SliderValue) =>
      setValues((current) => ({
        ...current,
        [definition.id]: firstValue(next),
      })),
  }))

  const onReset = () => setValues(initialValues(definitions))

  return { values, fields, onReset }
}
