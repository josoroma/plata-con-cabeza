import { useState } from 'react'

import type { DrillScore, FlawId } from '@/app/(es)/backtesting/types'
import { scoreAnswer } from '@/app/(es)/backtesting/utils'
import {
  drillFeedback,
  drillOptions,
  drillRound,
  drillStats,
} from '@/app/en/backtesting/utils'

/** One invented backtest per turn, four data flaws to choose from, a running score. */
export const useDataDrill = () => {
  const [turn, setTurn] = useState(1)
  const [picked, setPicked] = useState<FlawId | null>(null)
  const [score, setScore] = useState<DrillScore>({
    right: 0,
    total: 0,
    streak: 0,
  })
  const round = drillRound(turn)

  const onPick = (id: FlawId) => {
    setPicked(id)
    setScore((current) => scoreAnswer(current, id === round.item.flaw))
  }

  const onNext = () => {
    setPicked(null)
    setTurn((current) => current + 1)
  }

  return {
    text: round.item.text,
    options: drillOptions(round, picked, onPick),
    feedback: drillFeedback(round, picked),
    isAnswered: picked !== null,
    stats: drillStats(score, turn),
    onNext,
  }
}
