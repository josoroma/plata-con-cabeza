import {
  CRITERION_FILTERS,
  ORIGIN_FILTERS,
} from '@/app/en/costa-rica/constants'
import { comparisonView } from '@/app/en/costa-rica/utils'
import { useChoice } from '@/hooks/use-choice'

/** Filters the comparison by criterion and by where the option lives. */
export const useComparisonTable = () => {
  const criterion = useChoice(CRITERION_FILTERS, 'costos')
  const origin = useChoice(ORIGIN_FILTERS, 'todas')

  return {
    criterion,
    origin,
    view: comparisonView(criterion.value, origin.value),
  }
}
