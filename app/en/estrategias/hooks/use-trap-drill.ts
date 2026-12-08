import { useState } from 'react'

import type { DrillScore, TrapId } from '@/app/(es)/estrategias/types'
import { scoreAnswer } from '@/app/(es)/estrategias/utils'
import {
  trapFeedback,
  trapOptions,
  trapRound,
  trapStats,
} from '@/app/en/estrategias/utils'

/** One advertised result per turn, four traps to choose from, a running score. */
export const useTrapDrill = () => {
  const [turn, setTurn] = useState(1)
  const [picked, setPicked] = useState<TrapId | null>(null)
  const [score, setScore] = useState<DrillScore>({
    right: 0,
    total: 0,
    streak: 0,
  })
  const round = trapRound(turn)

  const onPick = (id: TrapId) => {
    setPicked(id)
    setScore((current) => scoreAnswer(current, id === round.trap))
  }

  const onNext = () => {
    setPicked(null)
    setTurn((current) => current + 1)
  }

  return {
    claim: round.claim,
    options: trapOptions(round, picked, onPick),
    feedback: trapFeedback(round, picked),
    isAnswered: picked !== null,
    stats: trapStats(score, turn),
    onNext,
  }
}
