import { LATEST_CURVE, YIELD_CURVES } from '@/app/(es)/bonos/constants'
import { curveView, findCurve } from '@/app/(es)/bonos/utils'
import { useChoice } from '@/hooks/use-choice'

/** Pick a dated Treasury curve and read its shape. */
export const useCurveExplorer = () => {
  const choice = useChoice(YIELD_CURVES, LATEST_CURVE)

  return { choice, ...curveView(findCurve(choice.value)) }
}
