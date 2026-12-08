'use client'

import { AVERAGE_CAPTION } from '@/app/(es)/analisis-tecnico/constants'
import { useAverageLab } from '@/app/(es)/analisis-tecnico/hooks/use-average-lab'
import { CandleChart } from '@/components/charts/candle-chart'
import { ChartLegend } from '@/components/charts/chart-legend'
import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const AverageLab = () => {
  const lab = useAverageLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='Un cruce de medias en dos mercados'
      caption={AVERAGE_CAPTION}
    >
      <div className='flex flex-wrap gap-x-6 gap-y-3 px-5 pb-4'>
        <div className='flex flex-col gap-2'>
          <p className='text-sm text-muted-foreground'>Serie de ejemplo</p>
          <ChoiceField
            label='Serie de ejemplo'
            options={lab.market.options}
            value={lab.market.value}
            onChange={lab.market.onChange}
          />
        </div>
        <div className='flex flex-col gap-2'>
          <p className='text-sm text-muted-foreground'>Tipo de media</p>
          <ChoiceField
            label='Tipo de media'
            options={lab.kind.options}
            value={lab.kind.value}
            onChange={lab.kind.onChange}
          />
        </div>
      </div>
      <ControlGrid className='sm:grid-cols-3'>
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
      <div className='px-1 sm:px-2'>
        <CandleChart
          scenario={lab.scenario}
          label={lab.label}
          height={300}
          showTime
        />
      </div>
      <ChartLegend scenario={lab.scenario} />
      <StatRow stats={lab.stats} className='border-t' />
      <Reading>{lab.reading}</Reading>
    </FigureFrame>
  )
}
