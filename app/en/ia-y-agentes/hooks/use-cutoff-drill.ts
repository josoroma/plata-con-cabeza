import { useState } from 'react'

import type { DrillScore, Verdict } from '@/app/(es)/ia-y-agentes/types'
import { scoreAfter } from '@/app/(es)/ia-y-agentes/utils'
import {
  drillStats,
  setupAt,
  verdictFeedback,
  verdictOptions,
} from '@/app/en/ia-y-agentes/utils'

/** One test setup at a time: the reader judges it, then reads why. */
export const useCutoffDrill = () => {
  const [turn, setTurn] = useState(0)
  const [picked, setPicked] = useState<Verdict | null>(null)
  const [score, setScore] = useState<DrillScore>({ right: 0, total: 0 })
  const setup = setupAt(turn)

  const onPick = (id: Verdict) => {
    setPicked(id)
    setScore((current) => scoreAfter(current, id === setup.answer))
  }

  const onNext = () => {
    setPicked(null)
    setTurn((current) => current + 1)
  }

  return {
    facts: setup.facts,
    options: verdictOptions(setup, picked, onPick),
    feedback: verdictFeedback(setup, picked),
    stats: drillStats(score, turn),
    isAnswered: picked !== null,
    onNext,
  }
}
