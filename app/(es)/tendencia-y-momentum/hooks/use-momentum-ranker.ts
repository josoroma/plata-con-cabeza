import {
  LOOKBACKS,
  MOMENTUM_RULES,
} from '@/app/(es)/tendencia-y-momentum/constants'
import { rankerView } from '@/app/(es)/tendencia-y-momentum/utils'
import { useChoice } from '@/hooks/use-choice'

/** Six assets, one lookback and the rule that decides what to buy. */
export const useMomentumRanker = () => {
  const lookback = useChoice(LOOKBACKS, '12')
  const rule = useChoice(MOMENTUM_RULES, 'serie')
  const view = rankerView(lookback.value, rule.value)

  return {
    lookback,
    rule,
    data: view.data,
    columns: view.columns,
    rows: view.rows,
    stats: view.stats,
    reading: view.reading,
    label: view.label,
  }
}
