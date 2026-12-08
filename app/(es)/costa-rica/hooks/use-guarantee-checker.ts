import { ENTITY_KINDS, GUARANTEE_FIELDS } from '@/app/(es)/costa-rica/constants'
import { guaranteeView } from '@/app/(es)/costa-rica/utils'
import { useChoice } from '@/hooks/use-choice'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** A deposit, where it sits and an assumed recovery in, the layers that pay it back out. */
export const useGuaranteeChecker = () => {
  const { values, fields, onReset } = useSliderFields(GUARANTEE_FIELDS)
  const kind = useChoice(ENTITY_KINDS, 'fgd')

  return {
    fields,
    kind,
    onReset,
    ...guaranteeView({ ...values, kind: kind.value }),
  }
}
