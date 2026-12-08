import { EQUITY_OPTIONS } from '@/app/(es)/mercados-e-indices/constants'
import { drawdownExplorer } from '@/app/(es)/mercados-e-indices/utils'
import { useChoice } from '@/hooks/use-choice'

/** Pick an index, see how far below its earlier high it closed each year. */
export const useDrawdownExplorer = () => {
  const choice = useChoice(EQUITY_OPTIONS, 'nasdaq100')

  return { choice, ...drawdownExplorer(choice.value) }
}
