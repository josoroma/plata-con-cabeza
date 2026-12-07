import { z } from 'zod'

/** Answers keyed by question id, each holding the id of the chosen option. */
export const QuizSubmissionSchema = z.object({
  answers: z.record(z.string().max(64), z.string().max(64)),
})

export type QuizSubmission = z.infer<typeof QuizSubmissionSchema>

/** One question's right option and explanation, as the answer key holds it. */
export const AnswerSchema = z.object({
  id: z.string().max(64),
  answer: z.string().max(64),
  explanation: z.string(),
})

export type Answer = z.infer<typeof AnswerSchema>

/**
 * A lesson's answer key: a static file written at build time
 * (/respuestas/<slug>.json) that the quiz fetches only when the reader submits.
 */
export const AnswerKeySchema = z.object({
  slug: z.string(),
  answers: z.array(AnswerSchema),
})

export type AnswerKey = z.infer<typeof AnswerKeySchema>
