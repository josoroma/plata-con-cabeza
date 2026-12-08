'use client'

import { ToggleList } from '@/app/(es)/bots-de-trading/components/toggle-list'
import {
  RUNAWAY_CHART_LABEL,
  RUNAWAY_SERIES,
} from '@/app/en/bots-de-trading/constants'
import { useRunawayLab } from '@/app/en/bots-de-trading/hooks/use-runaway-lab'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const RunawayLab = () => {
  const { items, fields, data, stats, reading, assumptions, onReset } =
    useRunawayLab()

  return (
    <FigureFrame
      kind='Simulator'
      title='A bot that forgets it already bought'
      caption={assumptions}
    >
      <div className='flex flex-wrap items-center justify-between gap-3 px-5 pb-3'>
        <p className='text-sm text-muted-foreground'>
          The bug repeats the buy every 10 seconds. While no control is switched
          on, the blue line covers the red one. Switch the controls on one at a
          time and then together.
        </p>
        <Button variant='outline' size='sm' onClick={onReset}>
          Start over
        </Button>
      </div>
      <ToggleList label='Bot controls' items={items} />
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
      <div className='border-t pt-3'>
        <TrendChart
          label={RUNAWAY_CHART_LABEL}
          data={data}
          series={RUNAWAY_SERIES}
          xKey='minuto'
          yFormat='dollars'
          xFormat='number'
          fitY
        />
      </div>
      <SeriesLegend series={RUNAWAY_SERIES} />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
