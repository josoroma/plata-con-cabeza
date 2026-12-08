import { useSetAtom } from 'jotai'
import { useState, useTransition } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { quizScoresAtom } from '@/lib/course/atoms'
import { uiText } from '@/lib/i18n/utils'
import { AnswerKeySchema } from '@/lib/quiz/schema'
import type { QuizProps, QuizResult } from '@/lib/quiz/types'
import {
  answerKeyPath,
  buildQuizItems,
  gradeSubmission,
  isComplete,
  keepBestScore,
  scoreLabel,
  scoreMessage,
} from '@/lib/quiz/utils'
import { withBasePath } from '@/lib/site/utils'

/**
 * Collects answers and, on submit, fetches the lesson's answer key (a static
 * file the page does not include), grades in the browser and turns the result
 * into what the quiz renders.
 */
export const useQuiz = ({ slug, questions }: QuizProps) => {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [result, setResult] = useState<QuizResult | null>(null)
  const [error, setError] = useState('')
  const [isPending, startTransition] = useTransition()
  const setScores = useSetAtom(quizScoresAtom)
  const locale = useLocale()

  const onSelect = (questionId: string, optionId: string) =>
    setAnswers((current) => ({ ...current, [questionId]: optionId }))

  const onSubmit = () =>
    startTransition(async () => {
      try {
        const response = await fetch(withBasePath(answerKeyPath(slug, locale)))
        if (!response.ok) throw new Error(`Answer key: ${response.status}`)
        const key = AnswerKeySchema.parse(await response.json())
        const graded = gradeSubmission(key.answers, { answers })
        setError('')
        setResult(graded)
        setScores((current) => keepBestScore(current, slug, graded))
      } catch {
        setError(uiText(locale).quizError)
      }
    })

  const onReset = () => {
    setAnswers({})
    setResult(null)
    setError('')
  }

  return {
    items: buildQuizItems(questions, answers, result, onSelect),
    canSubmit: isComplete(questions, answers) && !isPending,
    isPending,
    isGraded: result !== null,
    scoreLabel: result ? scoreLabel(result, locale) : '',
    scoreMessage: result ? scoreMessage(result, locale) : '',
    error,
    onSubmit,
    onReset,
  }
}
