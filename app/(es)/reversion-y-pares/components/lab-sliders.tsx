'use client'

import type { LabSlidersProps } from '@/app/(es)/reversion-y-pares/types'
import { ControlGrid } from '@/components/controls/control-grid'
import { SliderField } from '@/components/controls/slider-field'
import { Button } from '@/components/ui/button'

/** The sliders of a lab and the button that puts them back. */
export const LabSliders = ({ fields, onReset }: LabSlidersProps) => (
  <div className='flex flex-col gap-4 pb-4'>
    <ControlGrid className='pb-0'>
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
    <div className='px-5'>
      <Button variant='outline' size='sm' onClick={onReset}>
        Volver al inicio
      </Button>
    </div>
  </div>
)
