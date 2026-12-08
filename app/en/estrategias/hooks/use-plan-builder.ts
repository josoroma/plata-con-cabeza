import { useAtom } from 'jotai'
import { RESET } from 'jotai/utils'

import { planAtom } from '@/app/(es)/estrategias/atoms'
import type { PlanFieldId } from '@/app/(es)/estrategias/types'
import {
  normalizePlan,
  planCount,
  updatePlan,
} from '@/app/(es)/estrategias/utils'
import { planFields, planProgress, planRows } from '@/app/en/estrategias/utils'

/**
 * The written plan, kept in this browser's localStorage and nowhere else. Both
 * editions read and write the same stored plan.
 */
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
