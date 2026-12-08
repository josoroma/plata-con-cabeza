import { useState } from 'react'

import type { SheetLineId, SheetScore } from '@/app/(es)/etfs/types'
import { isSheetAnswer } from '@/app/(es)/etfs/utils'
import {
  buildSheetOptions,
  sheetFeedback,
  sheetQuestion,
  sheetStats,
} from '@/app/en/etfs/utils'

/** One question about the invented fact sheet at a time, with a score. */
export const useSheetDrill = () => {
  const [turn, setTurn] = useState(0)
  const [picked, setPicked] = useState<SheetLineId | null>(null)
  const [score, setScore] = useState<SheetScore>({ right: 0, total: 0 })
  const question = sheetQuestion(turn)

  const onPick = (id: SheetLineId) => {
    setPicked(id)
    setScore((current) => ({
      right: current.right + (isSheetAnswer(question, id) ? 1 : 0),
      total: current.total + 1,
    }))
  }

  const onNext = () => {
    setPicked(null)
    setTurn((current) => current + 1)
  }

  return {
    prompt: question.prompt,
    options: buildSheetOptions(question, picked, onPick),
    feedback: sheetFeedback(question, picked),
    isAnswered: picked !== null,
    stats: sheetStats(score, turn),
    onNext,
  }
}
