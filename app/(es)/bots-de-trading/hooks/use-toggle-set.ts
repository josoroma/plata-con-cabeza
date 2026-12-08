import { useState } from 'react'

import type { ToggleOption } from '@/app/(es)/bots-de-trading/types'
import { buildToggleItems, toggleKey } from '@/app/(es)/bots-de-trading/utils'

/** State for a group of independent on/off switches. */
export const useToggleSet = <Id extends string>(
  options: ToggleOption<Id>[],
  initial: Record<Id, boolean>,
) => {
  const [state, setState] = useState(initial)

  const onToggle = (id: Id) => setState((current) => toggleKey(current, id))
  const onReset = () => setState(initial)

  return { state, items: buildToggleItems(options, state, onToggle), onReset }
}
