'use client'

import { CandleGlyph } from '@/app/(es)/velas/components/candle-glyph'
import { useCandleBuilder } from '@/app/(es)/velas/hooks/use-candle-builder'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const CandleBuilder = () => {
  const { fields, geometry, stats, reading, onReset } = useCandleBuilder()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='Arme su vela'
      caption={
        <span aria-live='polite'>
          <strong className='font-medium text-foreground'>
            {reading.name}.
          </strong>{' '}
          {reading.text}
        </span>
      }
    >
      <div className='grid gap-6 px-5 pb-4 sm:grid-cols-[minmax(0,1fr)_16rem] sm:items-center'>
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
            Volver al inicio
          </Button>
        </div>
        <CandleGlyph geometry={geometry} label={reading.name} />
      </div>
      <StatRow stats={stats} className='border-t' />
    </FigureFrame>
  )
}
