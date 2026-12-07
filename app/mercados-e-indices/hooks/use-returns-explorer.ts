import { EQUITY_OPTIONS } from '@/app/mercados-e-indices/constants'
import { returnsExplorer } from '@/app/mercados-e-indices/utils'
import { useChoice } from '@/hooks/use-choice'

/** Pick an index, see each calendar year and the summary of the period. */
export const useReturnsExplorer = () => {
  const choice = useChoice(EQUITY_OPTIONS, 'sp500')

  return { choice, ...returnsExplorer(choice.value) }
}
