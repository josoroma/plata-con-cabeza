import { EQUITY_OPTIONS } from '@/app/(es)/mercados-e-indices/constants'
import { returnsExplorer } from '@/app/(es)/mercados-e-indices/utils'
import { useChoice } from '@/hooks/use-choice'

/** Pick an index, see each calendar year and the summary of the period. */
export const useReturnsExplorer = () => {
  const choice = useChoice(EQUITY_OPTIONS, 'sp500')

  return { choice, ...returnsExplorer(choice.value) }
}
