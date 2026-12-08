'use client'

import { OVERFIT_START, SOURCES } from '@/app/(es)/backtesting/constants'
import { useOverfitLab } from '@/app/(es)/backtesting/hooks/use-overfit-lab'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const OverfitLab = () => {
  const lab = useOverfitLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='La mejor de muchas variantes sin ventaja'
      caption={
        <>
          {lab.caption}
          <Cite source={SOURCES.BAILEY_2014} />
          <Cite source={SOURCES.BAILEY_DSR_2014} />
        </>
      }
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
        <Button variant='outline' size='sm' onClick={lab.onSearch}>
          Otra búsqueda
        </Button>
        <Button variant='ghost' size='sm' onClick={lab.onReset}>
          Volver al inicio
        </Button>
      </div>
      <TrendChart
        label={lab.label}
        data={lab.data}
        series={lab.series}
        xKey='mes'
        yFormat='number'
        xFormat='number'
        reference={OVERFIT_START}
        fitY
      />
      <SeriesLegend series={lab.series} />
      <StatRow stats={lab.stats} className='border-t' />
      <Reading>{lab.reading}</Reading>
    </FigureFrame>
  )
}
