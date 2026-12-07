export type QuizOption = {
  id: string
  text: string
}

/**
 * A full question, answer included. Never import these into client code: the
 * browser gets `toPublicQuestions(QUIZ)`, and the answers only on submit.
 */
export type QuizQuestion = {
  id: string
  prompt: string
  options: QuizOption[]
  /** Id of the correct option. */
  answer: string
  /** Shown after grading, right or wrong. */
  explanation: string
}

/** What the browser receives: the question without its answer. */
export type PublicQuestion = Pick<QuizQuestion, 'id' | 'prompt' | 'options'>

export type QuestionResult = {
  questionId: string
  isCorrect: boolean
  answer: string
  explanation: string
}

export type QuizResult = {
  score: number
  total: number
  results: QuestionResult[]
}

export type QuizProps = {
  /** Lesson slug: names the answer-key file and the stored best score. */
  slug: string
  questions: PublicQuestion[]
}

export type OptionState = 'idle' | 'selected' | 'correct' | 'wrong'

export type QuizOptionView = QuizOption & {
  state: OptionState
  isChecked: boolean
  isDisabled: boolean
  onSelect: () => void
}

export type QuizQuestionProps = {
  number: number
  prompt: string
  options: QuizOptionView[]
  feedback: { isCorrect: boolean; explanation: string } | null
}

export type QuizItem = QuizQuestionProps & {
  id: string
}

export type SelectAnswer = (questionId: string, optionId: string) => void
