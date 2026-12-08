import { LEVEL_FIELDS } from '@/app/(es)/analisis-tecnico/constants'
import { levelCaption, levelView } from '@/app/(es)/analisis-tecnico/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** One horizontal line the reader moves; the lab counts how price treated it. */
export const useLevelLab = () => {
  const { values, fields } = useSliderFields(LEVEL_FIELDS)
  const view = levelView(values.level)

  return {
    fields,
    scenario: view.scenario,
    label: view.label,
    stats: view.stats,
    verdict: view.verdict,
    caption: levelCaption(),
  }
}
