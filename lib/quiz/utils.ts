import type { Locale } from '@/lib/i18n/types'
import { localizePath } from '@/lib/i18n/utils'
import type { Answer, AnswerKey, QuizSubmission } from '@/lib/quiz/schema'
import type {
  OptionState,
  PublicQuestion,
  QuizItem,
  QuizQuestion,
  QuizResult,
  SelectAnswer,
} from '@/lib/quiz/types'
import { SCORE_MESSAGES } from '@/lib/quiz/constants'
import { seedFrom, seeded, shuffle } from '@/lib/sim/random'

/**
 * Slot of the right option for each of `count` questions: dealt from a deck
 * that holds every slot equally often, so no slot gets more than its share.
 */
export const answerSlots = (
  count: number,
  size: number,
  random: () => number,
) =>
  shuffle(
    Array.from(
      { length: Math.ceil(count / size) * size },
      (_, index) => index % size,
    ),
    random,
  ).slice(0, count)

/**
 * Strips answers and explanations before questions go to the browser, and
 * deals each question's options so the right one changes slot. Authors tend
 * to write it in the same place; grading goes by option id, so order is free.
 * The deal is seeded by the question ids, so every render gets the same order.
 */
export const toPublicQuestions = (
  questions: QuizQuestion[],
): PublicQuestion[] => {
  const random = seeded(seedFrom(questions.map(({ id }) => id).join('|')))
  const size = Math.max(1, ...questions.map(({ options }) => options.length))
  const slots = answerSlots(questions.length, size, random)

  return questions.map(({ id, prompt, options, answer }, index) => {
    const right = options.filter((option) => option.id === answer)
    const others = shuffle(
      options.filter((option) => option.id !== answer),
      random,
    )
    const slot = slots[index] % Math.max(1, options.length)

    return {
      id,
      prompt,
      options: [...others.slice(0, slot), ...right, ...others.slice(slot)],
    }
  })
}

/** Name of a lesson's answer-key file. */
export const answerKeyFile = (slug: string) => `${slug}.json`

/** Where the static export writes a lesson's answer key in each edition. */
export const answerKeyPath = (slug: string, locale: Locale = 'es') =>
  localizePath(`/respuestas/${answerKeyFile(slug)}`, locale)

/** What the answer-key file holds: each question's right option and explanation. */
export const toAnswerKey = (
  slug: string,
  questions: QuizQuestion[],
): AnswerKey => ({
  slug,
  answers: questions.map(({ id, answer, explanation }) => ({
    id,
    answer,
    explanation,
  })),
})

/** Grades against an answer key (or the full questions, which hold the same fields). */
export const gradeSubmission = (
  questions: Answer[],
  { answers }: QuizSubmission,
): QuizResult => {
  const results = questions.map((question) => ({
    questionId: question.id,
    isCorrect: answers[question.id] === question.answer,
    answer: question.answer,
    explanation: question.explanation,
  }))

  return {
    score: results.filter((result) => result.isCorrect).length,
    total: questions.length,
    results,
  }
}

const optionState = (
  optionId: string,
  chosen: string | undefined,
  answer: string | undefined,
): OptionState => {
  if (answer === undefined) return optionId === chosen ? 'selected' : 'idle'
  if (optionId === answer) return 'correct'
  return optionId === chosen ? 'wrong' : 'idle'
}

/** Everything the quiz needs to draw, with a bound handler per option. */
export const buildQuizItems = (
  questions: PublicQuestion[],
  answers: Record<string, string>,
  result: QuizResult | null,
  onSelect: SelectAnswer,
): QuizItem[] =>
  questions.map((question, index) => {
    const graded = result?.results.find(
      (item) => item.questionId === question.id,
    )

    return {
      id: question.id,
      number: index + 1,
      prompt: question.prompt,
      feedback: graded
        ? { isCorrect: graded.isCorrect, explanation: graded.explanation }
        : null,
      options: question.options.map((option) => ({
        ...option,
        state: optionState(option.id, answers[question.id], graded?.answer),
        isChecked: answers[question.id] === option.id,
        isDisabled: result !== null,
        onSelect: () => onSelect(question.id, option.id),
      })),
    }
  })

export const isComplete = (
  questions: PublicQuestion[],
  answers: Record<string, string>,
) => questions.every((question) => answers[question.id] !== undefined)

export const scoreLabel = (
  { score, total }: QuizResult,
  locale: Locale = 'es',
) =>
  locale === 'en'
    ? `${score} of ${total} answers correct`
    : `${score} de ${total} respuestas correctas`

export const scoreMessage = (
  { score, total }: QuizResult,
  locale: Locale = 'es',
) => {
  const share = score / total
  const band = share === 1 ? 'all' : share >= 0.7 ? 'most' : 'few'
  return SCORE_MESSAGES[locale][band]
}

export const keepBestScore = (
  scores: Record<string, number>,
  slug: string,
  { score, total }: QuizResult,
) => ({ ...scores, [slug]: Math.max(scores[slug] ?? 0, score / total) })
