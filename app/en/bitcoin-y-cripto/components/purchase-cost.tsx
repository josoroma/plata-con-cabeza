'use client'

import { usePurchaseCost } from '@/app/en/bitcoin-y-cripto/hooks/use-purchase-cost'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const PurchaseCost = () => {
  const { fields, stats, reading } = usePurchaseCost()

  return (
    <FigureFrame
      kind='Simulator'
      title='What it costs to go from colones to bitcoin'
      caption='The withdrawal fee is an assumption: each platform sets it per network and changes it without notice. It is converted to colones at ₡445.26 per dollar.'
    >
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
