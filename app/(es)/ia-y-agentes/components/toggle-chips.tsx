'use client'

import type { ToggleChipsProps } from '@/app/(es)/ia-y-agentes/types'
import { cn } from '@/lib/utils'

/** A labelled row of on-off chips. Several can be on at once. */
export const ToggleChips = ({ group }: ToggleChipsProps) => (
  <fieldset>
    <legend className='mb-2 text-xs font-medium text-muted-foreground'>
      {group.label}
    </legend>
    <div className='flex flex-wrap gap-1.5'>
      {group.toggles.map((toggle) => (
        <button
          key={toggle.id}
          type='button'
          aria-pressed={toggle.isActive}
          onClick={toggle.onSelect}
          className={cn(
            'rounded-full px-3 py-1 text-sm ring-1 ring-foreground/10 transition-colors outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
            toggle.isActive &&
              'bg-signal/15 text-foreground ring-signal/60 hover:bg-signal/15',
          )}
        >
          {toggle.label}
        </button>
      ))}
    </div>
  </fieldset>
)
