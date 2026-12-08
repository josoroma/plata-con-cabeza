import { atomWithStorage } from 'jotai/utils'

import {
  JOURNAL_SAMPLE,
  JOURNAL_STORAGE_KEY,
} from '@/app/(es)/gestion-de-riesgo/constants'
import type { JournalTrade } from '@/app/(es)/gestion-de-riesgo/types'

/** The reader's R journal. It starts with the sample and stays in this browser. */
export const journalTradesAtom = atomWithStorage<JournalTrade[]>(
  JOURNAL_STORAGE_KEY,
  JOURNAL_SAMPLE,
)
