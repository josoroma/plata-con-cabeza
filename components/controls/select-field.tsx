import { ArrowDown01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import type { SelectFieldProps } from '@/lib/controls/types'

/** A native drop-down: long option lists that a toggle group cannot hold. */
export const SelectField = ({
  label,
  options,
  value,
  onChange,
}: SelectFieldProps) => (
  <label className='relative flex items-center sm:w-64'>
    <span className='sr-only'>{label}</span>
    <select
      value={value}
      onChange={onChange}
      className='h-10 w-full appearance-none rounded-4xl border bg-background pr-10 pl-4 text-sm transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 dark:bg-input/30'
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
    <HugeiconsIcon
      icon={ArrowDown01Icon}
      strokeWidth={2}
      aria-hidden
      className='pointer-events-none absolute right-3.5 size-4 text-muted-foreground'
    />
  </label>
)
