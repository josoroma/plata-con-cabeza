import { ENTRY_EXAMPLE } from '@/app/(es)/portafolio/constants'
import { entryFields } from '@/app/(es)/portafolio/utils'
import { ENTRY_ASSETS, ENTRY_FIELDS } from '@/app/en/portafolio/constants'
import { buildEntry } from '@/app/en/portafolio/utils'
import { useChoice } from '@/hooks/use-choice'
import { useSliderFields } from '@/hooks/use-slider-fields'

export const useEntryLab = () => {
  const { values, fields } = useSliderFields(ENTRY_FIELDS)
  const asset = useChoice(ENTRY_ASSETS, ENTRY_EXAMPLE.asset)

  return {
    asset,
    fields: entryFields(fields, values.parts),
    ...buildEntry({
      asset: asset.value,
      start: values.start,
      parts: values.parts,
    }),
  }
}
