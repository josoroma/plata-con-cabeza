'use client'

import { useCapWeightLab } from '@/app/(es)/mercados-e-indices/hooks/use-cap-weight-lab'
import { DonutChart } from '@/components/charts/donut-chart'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const CapWeightLab = () => {
  const lab = useCapWeightLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='Un índice de seis empresas'
      caption='Datos de ejemplo. Las empresas, sus tamaños y sus rendimientos son inventados. Cada control fija el valor de mercado de una empresa, en miles de millones de dólares. En la leyenda del gráfico, entre paréntesis, va el rendimiento que tuvo su acción en el año.'
    >
      <ControlGrid>
        {lab.fields.map((field) => (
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
      <div className='flex flex-wrap gap-2 px-5 pb-4'>
        <Button variant='outline' size='sm' onClick={lab.onEqualise}>
          Igualar tamaños
        </Button>
        <Button variant='outline' size='sm' onClick={lab.onReset}>
          Volver al inicio
        </Button>
      </div>
      <div className='border-t pt-4'>
        <DonutChart label={lab.label} slices={lab.slices} format='percent' />
      </div>
      <StatRow stats={lab.stats} className='border-t' />
      <Reading>{lab.reading}</Reading>
    </FigureFrame>
  )
}
