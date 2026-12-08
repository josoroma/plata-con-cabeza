import { HISTORY_OPTIONS } from '@/app/en/bitcoin-y-cripto/constants'
import { historyView } from '@/app/en/bitcoin-y-cripto/utils'
import { useChoice } from '@/hooks/use-choice'

/** Switches the yearly comparison between return, volatility and correlation. */
export const usePriceHistory = () => {
  const choice = useChoice(HISTORY_OPTIONS, 'rendimiento')

  return { ...choice, view: historyView(choice.value) }
}
