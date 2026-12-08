'use client'

import { RSI_CAPTION } from '@/app/(es)/analisis-tecnico/constants'
import { useRsiLab } from '@/app/(es)/analisis-tecnico/hooks/use-rsi-lab'
import { CandleChart } from '@/components/charts/candle-chart'
import { ChartLegend } from '@/components/charts/chart-legend'
import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const RsiLab = () => {
  const lab = useRsiLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='La misma sobrecompra en dos mercados'
      caption={RSI_CAPTION}
    >
      <div className='flex flex-col gap-2 px-5 pb-4'>
        <p className='text-sm text-muted-foreground'>Serie de ejemplo</p>
        <ChoiceField
          label='Serie de ejemplo'
          options={lab.market.options}
          value={lab.market.value}
          onChange={lab.market.onChange}
        />
      </div>
      <ControlGrid className='sm:grid-cols-1'>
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
      <div className='px-1 sm:px-2'>
        <CandleChart
          scenario={lab.scenario}
          label={lab.label}
          height={260}
          showTime
        />
      </div>
      <ChartLegend scenario={lab.scenario} />
      <StatRow stats={lab.stats} className='border-t' />
      <Reading>{lab.reading}</Reading>
    </FigureFrame>
  )
}
