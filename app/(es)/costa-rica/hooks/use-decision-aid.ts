import { useState } from 'react'

import { DECISION_INITIAL } from '@/app/(es)/costa-rica/constants'
import type { DecisionQuestionId } from '@/app/(es)/costa-rica/types'
import { decisionCards } from '@/app/(es)/costa-rica/utils'

/** Four answers in, the trade-off each one implies on both sides out. */
export const useDecisionAid = () => {
  const [answers, setAnswers] = useState(DECISION_INITIAL)

  const onAnswer = (id: DecisionQuestionId, value: string) =>
    setAnswers((current) => ({ ...current, [id]: value }))

  return { cards: decisionCards(answers, onAnswer) }
}
