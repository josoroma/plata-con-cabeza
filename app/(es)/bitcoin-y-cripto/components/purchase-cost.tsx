'use client'

import { usePurchaseCost } from '@/app/(es)/bitcoin-y-cripto/hooks/use-purchase-cost'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const PurchaseCost = () => {
  const { fields, stats, reading } = usePurchaseCost()

  return (
    <FigureFrame
      kind='Simulador'
      title='Lo que cuesta pasar de colones a bitcoin'
      caption='La comisión de retiro es un supuesto: cada plataforma la fija por red y la cambia sin aviso. Se convierte a colones a ₡445,26 por dólar.'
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
