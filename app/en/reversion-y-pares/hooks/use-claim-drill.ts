import { useState } from 'react'

import type { DrillScore, Verdict } from '@/app/(es)/reversion-y-pares/types'
import { scoreClaim } from '@/app/(es)/reversion-y-pares/utils'
import {
  claimFeedback,
  claimOptions,
  claimRound,
  claimStats,
} from '@/app/en/reversion-y-pares/utils'

/** One claim per turn, three verdicts to choose from, a running score. */
export const useClaimDrill = () => {
  const [turn, setTurn] = useState(1)
  const [picked, setPicked] = useState<Verdict | null>(null)
  const [score, setScore] = useState<DrillScore>({
    right: 0,
    total: 0,
    streak: 0,
  })
  const round = claimRound(turn)

  const onPick = (id: Verdict) => {
    setPicked(id)
    setScore((current) => scoreClaim(current, id === round.verdict))
  }

  const onNext = () => {
    setPicked(null)
    setTurn((current) => current + 1)
  }

  return {
    claim: round.text,
    options: claimOptions(round, picked, onPick),
    feedback: claimFeedback(round, picked),
    isAnswered: picked !== null,
    stats: claimStats(score, turn),
    onNext,
  }
}
