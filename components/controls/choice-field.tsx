'use client'

import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useSelectedInView } from '@/hooks/use-selected-in-view'
import type { ChoiceFieldProps } from '@/lib/controls/types'

/**
 * A single-choice segmented control. Scrolls sideways on narrow screens and
 * keeps the chosen option in view.
 */
export const ChoiceField = ({
  label,
  options,
  value,
  onChange,
}: ChoiceFieldProps) => {
  const scrollerRef = useSelectedInView(value)

  return (
    <div
      ref={scrollerRef}
      className='max-w-full [scrollbar-width:none] overflow-x-auto max-sm:[&_button]:px-2!'
    >
      <ToggleGroup
        aria-label={label}
        variant='outline'
        size='sm'
        spacing={0}
        value={[value]}
        onValueChange={onChange}
      >
        {options.map((option) => (
          <ToggleGroupItem key={option.value} value={option.value}>
            {option.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}
