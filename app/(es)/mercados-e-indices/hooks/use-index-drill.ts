import { useState } from 'react'

import type { IndexId } from '@/app/(es)/mercados-e-indices/types'
import {
  buildDrillOptions,
  drillFeedback,
  drillProgress,
  drillRound,
  drillStats,
} from '@/app/(es)/mercados-e-indices/utils'

/** One holding, four indices, a running score. */
export const useIndexDrill = () => {
  const [turn, setTurn] = useState(1)
  const [picked, setPicked] = useState<IndexId | null>(null)
  const [score, setScore] = useState({ right: 0, total: 0, streak: 0 })
  const round = drillRound(turn)

  const onPick = (id: IndexId) => {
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
    prompt: round.prompt,
    progress: drillProgress(turn),
    options: buildDrillOptions(round, picked, onPick),
    stats: drillStats(score.right, score.total, score.streak),
    feedback: drillFeedback(round, picked),
    isAnswered: picked !== null,
    onNext,
  }
}
