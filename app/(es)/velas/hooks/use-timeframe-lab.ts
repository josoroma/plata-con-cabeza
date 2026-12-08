import { TIMEFRAMES } from '@/app/(es)/velas/constants'
import {
  findTimeframe,
  timeframeLabel,
  timeframeScene,
} from '@/app/(es)/velas/utils'
import { useChoice } from '@/hooks/use-choice'

export const useTimeframeLab = () => {
  const choice = useChoice(TIMEFRAMES, 'm5')

  return {
    choice,
    scenario: timeframeScene(choice.value),
    label: timeframeLabel(choice.value),
    reading: findTimeframe(choice.value).reading,
  }
}
