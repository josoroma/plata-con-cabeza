import type { Detail } from '@/app/(es)/bitcoin-y-cripto/types'
import { useChoice } from '@/hooks/use-choice'
import type { ChoiceOption } from '@/lib/controls/types'

/** One option picked from a list, and the details that belong to it. */
export const useDetailExplorer = (
  options: ChoiceOption[],
  initial: string,
  details: Record<string, Detail>,
) => {
  const choice = useChoice(options, initial)

  return { ...choice, detail: details[choice.value] ?? details[initial] }
}
