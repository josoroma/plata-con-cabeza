import { atomWithStorage } from 'jotai/utils'

import { EMPTY_PLAN, PLAN_STORAGE_KEY } from '@/app/estrategias/constants'
import type { TradingPlan } from '@/app/estrategias/types'

/**
 * The reader's written plan. It renders empty on the server and on the first
 * client render, then picks up what this browser's localStorage holds.
 */
export const planAtom = atomWithStorage<TradingPlan>(
  PLAN_STORAGE_KEY,
  EMPTY_PLAN,
)
