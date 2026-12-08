import { DOMICILE_FIELDS } from '@/app/(es)/etfs/constants'
import { domicileView } from '@/app/(es)/etfs/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** Dividend tax and estate exposure of the same holding in two domiciles. */
export const useDomicileComparator = () => {
  const { values, fields, onReset } = useSliderFields(DOMICILE_FIELDS)

  return { fields, ...domicileView(values), onReset }
}
