import {
  HORIZON_ASSETS,
  HORIZON_INITIAL,
} from '@/app/(es)/fundamentos/constants'
import { horizonView } from '@/app/(es)/fundamentos/utils'
import { useChoice } from '@/hooks/use-choice'

/** One series at a time: its worst and best result for each holding period. */
export const useHorizonLab = () => {
  const { value, options, onChange } = useChoice(
    HORIZON_ASSETS,
    HORIZON_INITIAL,
  )

  return { value, options, onChange, ...horizonView(value) }
}
