'use client'

import { EQUITY_START } from '@/app/(es)/estrategias/constants'
import { useExpectancyLab } from '@/app/(es)/estrategias/hooks/use-expectancy-lab'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const ExpectancyLab = () => {
  const lab = useExpectancyLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='La misma regla en diez cuentas'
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
      <TrendChart
        label={lab.label}
        data={lab.data}
        series={lab.series}
        xKey='trade'
        yFormat='number'
        xFormat='number'
        reference={EQUITY_START}
        fitY
      />
      <SeriesLegend series={lab.series} />
      <StatRow stats={lab.stats} className='border-t' />
      <Reading>{lab.reading}</Reading>
    </FigureFrame>
  )
}
