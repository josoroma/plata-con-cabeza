import { REGIMES, STRATEGIES } from '@/app/(es)/estrategias/constants'
import { strategyView } from '@/app/(es)/estrategias/utils'
import { useChoice } from '@/hooks/use-choice'

/** One rule on one kind of market: the trades it took and how they ended. */
export const useStrategyLab = () => {
  const strategy = useChoice(STRATEGIES, 'ruptura')
  const regime = useChoice(REGIMES, 'tendencia')
  const view = strategyView(strategy.value, regime.value)

  return {
    strategy,
    regime,
    rule: view.rule,
    description: view.description,
    scenario: view.scenario,
    stats: view.stats,
    reading: view.reading,
    label: view.label,
  }
}
