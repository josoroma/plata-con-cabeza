'use client'

import { useCapWeightLab } from '@/app/en/mercados-e-indices/hooks/use-cap-weight-lab'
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
      kind='Lab'
      title='An index of six companies'
      caption='Example data. The companies, their sizes and their returns are made up. Each control sets the market value of one company, in billions of dollars. In the chart legend, the figure in parentheses is the return its stock had for the year.'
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
          Make sizes equal
        </Button>
        <Button variant='outline' size='sm' onClick={lab.onReset}>
          Reset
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
