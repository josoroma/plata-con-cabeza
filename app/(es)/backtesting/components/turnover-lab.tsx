'use client'

import { SOURCES } from '@/app/(es)/backtesting/constants'
import { useTurnoverLab } from '@/app/(es)/backtesting/hooks/use-turnover-lab'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const TurnoverLab = () => {
  const lab = useTurnoverLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='Cuántas vueltas aguanta una ventaja'
      caption={
        <>
          {lab.caption}
          <Cite source={SOURCES.OBSERVADOR_FX} />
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
      <div className='flex flex-wrap items-end justify-between gap-x-6 gap-y-3 px-5 pb-3'>
        <div className='flex min-w-0 flex-col gap-2'>
          <p aria-hidden className='text-sm text-muted-foreground'>
            Moneda de la plata que invierte
          </p>
          <ChoiceField
            label='Moneda de la plata que invierte'
            options={lab.currency.options}
            value={lab.currency.value}
            onChange={lab.currency.onChange}
          />
        </div>
        <Button variant='ghost' size='sm' onClick={lab.onReset}>
          Volver al inicio
        </Button>
      </div>
      <TrendChart
        label={lab.label}
        data={lab.data}
        series={lab.series}
        xKey='vueltas'
        yFormat='percent'
        xFormat='number'
        reference={0}
        fitY
      />
      <SeriesLegend series={lab.series} />
      <StatRow stats={lab.stats} className='border-t' />
      <Reading>{lab.reading}</Reading>
    </FigureFrame>
  )
}
