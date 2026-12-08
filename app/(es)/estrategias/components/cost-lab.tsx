'use client'

import { FREQUENCY_SERIES } from '@/app/(es)/estrategias/constants'
import { useCostLab } from '@/app/(es)/estrategias/hooks/use-cost-lab'
import { BarsChart } from '@/components/charts/bars-chart'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const CostLab = () => {
  const lab = useCostLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='Cuánto hay que ganar solo para pagar los costos'
      caption={lab.caption}
    >
      <ControlGrid className='sm:grid-cols-2 lg:grid-cols-3'>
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
      <div className='flex justify-end px-5 pb-2'>
        <Button variant='outline' size='sm' onClick={lab.onReset}>
          Volver al inicio
        </Button>
      </div>
      <BarsChart
        label={lab.label}
        data={lab.bars}
        series={FREQUENCY_SERIES}
        xKey='estilo'
        yFormat='percent'
      />
      <StatRow stats={lab.stats} className='border-t' />
      <Reading>{lab.reading}</Reading>
    </FigureFrame>
  )
}
