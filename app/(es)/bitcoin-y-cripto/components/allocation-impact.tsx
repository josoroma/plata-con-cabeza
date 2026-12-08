'use client'

import { useAllocationImpact } from '@/app/(es)/bitcoin-y-cripto/hooks/use-allocation-impact'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const AllocationImpact = () => {
  const { fields, stats, reading } = useAllocationImpact()

  return (
    <FigureFrame kind='Simulador' title='Cuánto pesa una caída según el tamaño'>
      <ControlGrid>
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
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
