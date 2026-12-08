import { useState } from 'react'

import type { VerdictRound } from '@/app/(es)/bitcoin-y-cripto/types'
import { roundAt, verdictFeedback } from '@/app/(es)/bitcoin-y-cripto/utils'
import { drillProgress, drillScore } from '@/app/en/bitcoin-y-cripto/utils'

/** Yes-or-no practice rounds with feedback after each answer. */
export const useVerdictDrill = (rounds: VerdictRound[]) => {
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState<boolean | null>(null)
  const [hits, setHits] = useState(0)
  const [answered, setAnswered] = useState(0)

  const round = roundAt(rounds, index)

  const onAnswer = (value: boolean) => {
    if (answer !== null) return
    setAnswer(value)
    setAnswered(answered + 1)
    if (value === round.truth) setHits(hits + 1)
  }

  return {
    round,
    progress: drillProgress(index, rounds.length),
    score: drillScore(hits, answered),
    feedback: answer === null ? null : verdictFeedback(round, answer),
    isAnswered: answer !== null,
    onYes: () => onAnswer(true),
    onNo: () => onAnswer(false),
    onNext: () => {
      setIndex(index + 1)
      setAnswer(null)
    },
  }
}
