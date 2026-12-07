import type { SliderDefinition, SliderValue } from '@/lib/controls/types'

export const initialValues = <Id extends string>(
  definitions: SliderDefinition<Id>[],
) =>
  Object.fromEntries(
    definitions.map((definition) => [definition.id, definition.initial]),
  ) as Record<Id, number>

/** Base UI sliders report a number or a list; a single thumb needs the first. */
export const firstValue = (value: SliderValue) =>
  typeof value === 'number' ? value : value[0]
