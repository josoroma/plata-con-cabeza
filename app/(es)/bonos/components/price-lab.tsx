'use client'

import { SeesawGlyph } from '@/app/(es)/bonos/components/seesaw-glyph'
import { usePriceLab } from '@/app/(es)/bonos/hooks/use-price-lab'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const PriceLab = () => {
  const { fields, onReset, geometry, label, stats, reading } = usePriceLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='El balancín de la tasa y el precio'
      caption='Bono inventado, con dos cupones al año y precios por cada 100 de valor facial. El precio suma todos los pagos que faltan, cada uno descontado a la tasa que pide el mercado.'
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
            Volver al inicio
          </Button>
        </div>
        <SeesawGlyph geometry={geometry} label={label} />
      </div>
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
