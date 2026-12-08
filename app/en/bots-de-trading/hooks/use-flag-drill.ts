import { useState } from 'react'

import { FLAG_SCORE_START } from '@/app/(es)/bots-de-trading/constants'
import type { FlagId } from '@/app/(es)/bots-de-trading/types'
import { scoreAnswer } from '@/app/(es)/bots-de-trading/utils'
import {
  flagFeedback,
  flagOptions,
  flagRound,
  flagSources,
  flagStats,
} from '@/app/en/bots-de-trading/utils'

/** One invented ad per round, four possible red flags, a running score. */
export const useFlagDrill = () => {
  const [turn, setTurn] = useState(1)
  const [picked, setPicked] = useState<FlagId | null>(null)
  const [score, setScore] = useState(FLAG_SCORE_START)
  const round = flagRound(turn)

  const onPick = (id: FlagId) => {
    setPicked(id)
    setScore((current) => scoreAnswer(current, id === round.ad.flag))
  }

  const onNext = () => {
    setPicked(null)
    setTurn((current) => current + 1)
  }

  return {
    ad: round.ad.text,
    options: flagOptions(round, picked, onPick),
    feedback: flagFeedback(round, picked),
    sources: flagSources(round, picked),
    stats: flagStats(score, turn),
    isAnswered: picked !== null,
    onNext,
  }
}
