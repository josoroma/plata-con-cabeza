import { useState } from 'react'

import type { ActivityKind } from '@/app/(es)/fundamentos/types'
import {
  activityCase,
  activityFeedback,
  activityProgress,
  activityStats,
  buildActivityChoices,
} from '@/app/(es)/fundamentos/utils'

/** One short case at a time, three labels to choose from, a running score. */
export const useActivityDrill = () => {
  const [turn, setTurn] = useState(1)
  const [picked, setPicked] = useState<ActivityKind | null>(null)
  const [score, setScore] = useState({ right: 0, total: 0, streak: 0 })
  const current = activityCase(turn)

  const onPick = (id: ActivityKind) => {
    const isRight = id === current.answer
    setPicked(id)
    setScore((previous) => ({
      right: previous.right + (isRight ? 1 : 0),
      total: previous.total + 1,
      streak: isRight ? previous.streak + 1 : 0,
    }))
  }

  const onNext = () => {
    setPicked(null)
    setTurn((previous) => previous + 1)
  }

  return {
    text: current.text,
    progress: activityProgress(turn),
    choices: buildActivityChoices(current, picked, onPick),
    stats: activityStats(score.right, score.total, score.streak),
    feedback: activityFeedback(current, picked),
    isAnswered: picked !== null,
    onNext,
  }
}
