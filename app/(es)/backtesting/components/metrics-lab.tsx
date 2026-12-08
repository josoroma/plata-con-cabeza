'use client'

import { METRICS_START } from '@/app/(es)/backtesting/constants'
import { useMetricsLab } from '@/app/(es)/backtesting/hooks/use-metrics-lab'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const MetricsLab = () => {
  const lab = useMetricsLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='La misma ventaja real, otra muestra de operaciones'
      caption={lab.caption}
    >
      <ControlGrid className='lg:grid-cols-3'>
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
      <div className='flex flex-wrap justify-end gap-2 px-5 pb-2'>
        <Button variant='outline' size='sm' onClick={lab.onSample}>
          Otra muestra
        </Button>
        <Button variant='ghost' size='sm' onClick={lab.onReset}>
          Volver al inicio
        </Button>
      </div>
      <TrendChart
        label={lab.label}
        data={lab.data}
        series={lab.series}
        xKey='operacion'
        yFormat='number'
        xFormat='number'
        reference={METRICS_START}
        fitY
      />
      <SeriesLegend series={lab.series} />
      <StatRow stats={lab.stats} className='border-t' />
      <Reading>{lab.reading}</Reading>
    </FigureFrame>
  )
}
