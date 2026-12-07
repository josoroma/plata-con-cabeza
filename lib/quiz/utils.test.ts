import { describe, expect, it } from 'vitest'

import type { QuizQuestion } from '@/lib/quiz/types'
import {
  answerKeyPath,
  answerSlots,
  gradeSubmission,
  keepBestScore,
  toAnswerKey,
  toPublicQuestions,
} from '@/lib/quiz/utils'
import { seeded } from '@/lib/sim/random'

/** Five questions whose author always wrote the right answer second. */
const LOPSIDED: QuizQuestion[] = ['p1', 'p2', 'p3', 'p4', 'p5'].map((id) => ({
  id,
  prompt: '¿?',
  options: ['a', 'b', 'c', 'd'].map((option) => ({ id: option, text: option })),
  answer: 'b',
  explanation: '',
}))

const QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    prompt: '¿Uno?',
    options: [
      { id: 'a', text: 'A' },
      { id: 'b', text: 'B' },
    ],
    answer: 'a',
    explanation: 'Porque sí.',
  },
  {
    id: 'q2',
    prompt: '¿Dos?',
    options: [
      { id: 'a', text: 'A' },
      { id: 'b', text: 'B' },
    ],
    answer: 'b',
    explanation: 'Porque también.',
  },
]

describe('quiz', () => {
  it('never sends answers to the browser', () => {
    const [first] = toPublicQuestions(QUESTIONS)
    expect(first).not.toHaveProperty('answer')
    expect(first).not.toHaveProperty('explanation')
  })

  it('keeps every option and only changes their order', () => {
    toPublicQuestions(LOPSIDED).forEach((question, index) => {
      expect(question.id).toBe(LOPSIDED[index].id)
      expect(question.options.map(({ id }) => id).sort()).toEqual([
        'a',
        'b',
        'c',
        'd',
      ])
    })
  })

  it('deals the same order on every render', () => {
    expect(toPublicQuestions(LOPSIDED)).toEqual(toPublicQuestions(LOPSIDED))
  })

  it('moves the right option between slots', () => {
    const slots = toPublicQuestions(LOPSIDED).map(({ options }) =>
      options.findIndex(({ id }) => id === 'b'),
    )
    const perSlot = [0, 1, 2, 3].map(
      (slot) => slots.filter((at) => at === slot).length,
    )
    expect(Math.max(...perSlot)).toBeLessThanOrEqual(2)
    expect(new Set(slots).size).toBeGreaterThanOrEqual(3)
  })

  it('deals every slot equally often when the deck is used up', () => {
    const slots = answerSlots(8, 4, seeded(1))
    expect([...slots].sort()).toEqual([0, 0, 1, 1, 2, 2, 3, 3])
  })

  it('grades a submission', () => {
    const result = gradeSubmission(QUESTIONS, { answers: { q1: 'a', q2: 'a' } })
    expect(result.score).toBe(1)
    expect(result.total).toBe(2)
    expect(result.results[1]).toMatchObject({ isCorrect: false, answer: 'b' })
  })

  it('grades against the answer key the browser fetches', () => {
    const key = toAnswerKey('velas', QUESTIONS)
    expect(key).toEqual({
      slug: 'velas',
      answers: [
        { id: 'q1', answer: 'a', explanation: 'Porque sí.' },
        { id: 'q2', answer: 'b', explanation: 'Porque también.' },
      ],
    })
    const result = gradeSubmission(key.answers, {
      answers: { q1: 'a', q2: 'b' },
    })
    expect(result.score).toBe(2)
    expect(answerKeyPath('velas')).toBe('/respuestas/velas.json')
  })

  it('counts unanswered questions as wrong', () => {
    expect(gradeSubmission(QUESTIONS, { answers: {} }).score).toBe(0)
  })

  it('keeps the best score per lesson', () => {
    const half = { score: 1, total: 2, results: [] }
    expect(keepBestScore({ velas: 1 }, 'velas', half)).toEqual({ velas: 1 })
    expect(keepBestScore({}, 'velas', half)).toEqual({ velas: 0.5 })
  })
})
