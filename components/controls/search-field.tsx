import { Search01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import type { SearchFieldProps } from '@/lib/controls/types'

/** A text box for filtering a list as the reader types. */
export const SearchField = ({
  label,
  placeholder,
  value,
  onChange,
}: SearchFieldProps) => (
  <label className='relative flex min-w-0 flex-1 items-center'>
    <span className='sr-only'>{label}</span>
    <HugeiconsIcon
      icon={Search01Icon}
      strokeWidth={2}
      aria-hidden
      className='pointer-events-none absolute left-3.5 size-4 text-muted-foreground'
    />
    <input
      type='search'
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      autoComplete='off'
      spellCheck={false}
      className='h-10 w-full rounded-4xl border bg-background pr-4 pl-10 text-sm transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 dark:bg-input/30'
    />
  </label>
)
