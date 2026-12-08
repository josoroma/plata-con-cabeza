import { useAtom } from 'jotai'
import { RESET } from 'jotai/utils'

import { planAtom } from '@/app/(es)/estrategias/atoms'
import type { PlanFieldId } from '@/app/(es)/estrategias/types'
import {
  normalizePlan,
  planCount,
  planFields,
  planProgress,
  planRows,
  updatePlan,
} from '@/app/(es)/estrategias/utils'

/** The written plan, kept in this browser's localStorage and nowhere else. */
export const usePlanBuilder = () => {
  const [stored, setPlan] = useAtom(planAtom)
  const plan = normalizePlan(stored)

  const onEdit = (id: PlanFieldId, text: string) =>
    setPlan((current) => updatePlan(normalizePlan(current), id, text))

  const onClear = () => setPlan(RESET)

  return {
    fields: planFields(plan, onEdit),
    rows: planRows(plan),
    progress: planProgress(plan),
    canClear: planCount(plan) > 0,
    onClear,
  }
}
