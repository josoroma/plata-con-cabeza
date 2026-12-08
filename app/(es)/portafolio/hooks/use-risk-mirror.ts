import { useState } from 'react'

import type { MirrorAnswers } from '@/app/(es)/portafolio/types'
import { buildMirrorQuestions, readMirror } from '@/app/(es)/portafolio/utils'

/** Answers to the risk questions. They stay in this tab and are never sent. */
export const useRiskMirror = () => {
  const [answers, setAnswers] = useState<MirrorAnswers>({})

  const onPick = (questionId: string, optionId: string) =>
    setAnswers((current) => ({ ...current, [questionId]: optionId }))

  const onReset = () => setAnswers({})

  return {
    questions: buildMirrorQuestions(answers, onPick),
    ...readMirror(answers),
    onReset,
  }
}
