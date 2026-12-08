'use client'

import { SizingTable } from '@/app/(es)/simulador/components/sizing-table'
import type { OrderTicketProps } from '@/app/(es)/simulador/types'
import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { SliderField } from '@/components/controls/slider-field'
import { Button } from '@/components/ui/button'

export const OrderTicket = ({
  side,
  setup,
  fields,
  lines,
  levels,
  note,
  submitLabel,
  canSubmit,
  swingLabel,
  onSwingStop,
  onSubmit,
}: OrderTicketProps) => (
  <div className='flex flex-col gap-5 border-t px-5 py-4'>
    <div className='flex flex-col gap-4 sm:flex-row sm:items-start'>
      <div className='flex shrink-0 flex-col gap-1.5'>
        <span className='text-xs text-muted-foreground'>Side</span>
        <ChoiceField
          label='Order side'
          options={side.options}
          value={side.value}
          onChange={side.onChange}
        />
      </div>
      <div className='flex min-w-0 flex-col gap-1.5'>
        <span className='text-xs text-muted-foreground'>Entry plan</span>
        <ChoiceField
          label='Entry plan'
          options={setup.options}
          value={setup.value}
          onChange={setup.onChange}
        />
      </div>
    </div>
    <ControlGrid className='px-0 pb-0 lg:grid-cols-3'>
      {fields.map((field) => (
        <SliderField
          key={field.id}
          label={field.label}
          display={field.display}
          value={field.value}
          min={field.min}
          max={field.max}
          step={field.step}
          onChange={field.onChange}
        />
      ))}
    </ControlGrid>
    <Button
      variant='outline'
      size='sm'
      className='self-start'
      onClick={onSwingStop}
    >
      {swingLabel}
    </Button>
    <SizingTable caption='How the size is worked out' lines={lines} />
    <p className='text-sm leading-6 text-muted-foreground'>{levels}</p>
    {note && <p className='text-sm leading-6 text-signal'>{note}</p>}
    <Button
      className='self-start'
      focusableWhenDisabled
      disabled={!canSubmit}
      onClick={onSubmit}
    >
      {submitLabel}
    </Button>
  </div>
)
