import {
  DOMICILE_OPTIONS,
  EXPOSURE_OPTIONS,
  POLICY_OPTIONS,
} from '@/app/(es)/etfs/constants'
import { filterFunds, finderSummary, fundRows } from '@/app/(es)/etfs/utils'
import { useChoice } from '@/hooks/use-choice'

/** The reference table, filtered by exposure, domicile and income policy. */
export const useFundFinder = () => {
  const exposure = useChoice(EXPOSURE_OPTIONS, 'todas')
  const domicile = useChoice(DOMICILE_OPTIONS, 'todos')
  const policy = useChoice(POLICY_OPTIONS, 'todas')
  const filters = {
    exposure: exposure.value,
    domicile: domicile.value,
    policy: policy.value,
  }
  const funds = filterFunds(filters)

  return {
    exposure,
    domicile,
    policy,
    rows: fundRows(funds),
    summary: finderSummary(filters, funds),
  }
}
