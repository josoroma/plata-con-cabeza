import { useState } from 'react'

import type { ChoiceOption } from '@/lib/controls/types'

/** State for a single-choice toggle group. */
export const useChoice = <Value extends string>(
  options: ChoiceOption<Value>[],
  initial: Value,
) => {
  const [value, setValue] = useState(initial)

  const onChange = (next: string[]) => {
    const picked = options.find((option) => option.value === next[0])
    if (picked) setValue(picked.value)
  }

  return { value, options, onChange }
}
