import { useState } from 'react'

import type { PatternId } from '@/app/(es)/velas/types'
import { buildRound, patternScene } from '@/app/(es)/velas/utils'
import {
  buildDrillOptions,
  drillFeedback,
  drillStats,
} from '@/app/en/velas/utils'

/** A guessing game: one unlabelled pattern, four names, a running score. */
export const usePatternDrill = () => {
  const [turn, setTurn] = useState(1)
  const [picked, setPicked] = useState<PatternId | null>(null)
  const [score, setScore] = useState({ right: 0, total: 0, streak: 0 })
  const round = buildRound(turn)

  const onPick = (id: PatternId) => {
    const isRight = id === round.answer
    setPicked(id)
    setScore((current) => ({
      right: current.right + (isRight ? 1 : 0),
      total: current.total + 1,
      streak: isRight ? current.streak + 1 : 0,
    }))
  }

  const onNext = () => {
    setPicked(null)
    setTurn((current) => current + 1)
  }

  return {
    scenario: patternScene(round.answer),
    options: buildDrillOptions(round, picked, onPick),
    stats: drillStats(score.right, score.total, score.streak),
    feedback: drillFeedback(round, picked),
    isAnswered: picked !== null,
    isRight: picked === round.answer,
    onNext,
  }
}
