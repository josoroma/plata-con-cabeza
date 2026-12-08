'use client'

import { SeesawGlyph } from '@/app/(es)/bonos/components/seesaw-glyph'
import { usePriceLab } from '@/app/en/bonos/hooks/use-price-lab'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const PriceLab = () => {
  const { fields, onReset, geometry, label, stats, reading } = usePriceLab()

  return (
    <FigureFrame
      kind='Lab'
      title='The rate and price seesaw'
      caption='A made-up bond, with two coupons a year and prices per 100 of face value. The price adds up every payment still to come, each one discounted at the rate the market asks for.'
    >
      <div className='grid gap-6 px-5 pb-4 sm:grid-cols-[minmax(0,1fr)_18rem] sm:items-center'>
        <div className='flex flex-col gap-5'>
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
          <Button
            variant='outline'
            size='sm'
            className='self-start'
            onClick={onReset}
          >
            Reset
          </Button>
        </div>
        <SeesawGlyph geometry={geometry} label={label} />
      </div>
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
