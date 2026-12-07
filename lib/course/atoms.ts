import { atomWithStorage } from 'jotai/utils'

import {
  STORAGE_KEY_COMPLETED,
  STORAGE_KEY_SCORES,
} from '@/lib/course/constants'

/** Slugs of the lessons the reader has marked as finished. */
export const completedLessonsAtom = atomWithStorage<string[]>(
  STORAGE_KEY_COMPLETED,
  [],
)

/** Best quiz score per lesson slug, as a fraction from 0 to 1. */
export const quizScoresAtom = atomWithStorage<Record<string, number>>(
  STORAGE_KEY_SCORES,
  {},
)
