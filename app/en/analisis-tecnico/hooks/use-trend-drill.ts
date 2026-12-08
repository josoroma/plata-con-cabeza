import { useState } from 'react'

import type { TrendState } from '@/app/(es)/analisis-tecnico/types'
import { trendAnswer } from '@/app/(es)/analisis-tecnico/utils'
import {
  buildTrendOptions,
  trendChartLabel,
  trendFeedback,
  trendRoundLabel,
  trendScene,
  trendStats,
} from '@/app/en/analisis-tecnico/utils'

/** Nine unlabelled charts in a fixed order, three answers, a running score. */
export const useTrendDrill = () => {
  const [turn, setTurn] = useState(1)
  const [picked, setPicked] = useState<TrendState | null>(null)
  const [score, setScore] = useState({ right: 0, total: 0, streak: 0 })
  const isAnswered = picked !== null

  const onPick = (id: TrendState) => {
    const isRight = id === trendAnswer(turn)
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
    scenario: trendScene(turn, isAnswered),
    roundLabel: trendRoundLabel(turn),
    chartLabel: trendChartLabel(turn, isAnswered),
    options: buildTrendOptions(turn, picked, onPick),
    feedback: trendFeedback(turn, picked),
    stats: trendStats(score.right, score.total, score.streak),
    isAnswered,
    onNext,
  }
}
