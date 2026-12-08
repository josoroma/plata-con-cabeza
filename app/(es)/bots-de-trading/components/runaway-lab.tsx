'use client'

import { ToggleList } from '@/app/(es)/bots-de-trading/components/toggle-list'
import {
  RUNAWAY_CHART_LABEL,
  RUNAWAY_SERIES,
} from '@/app/(es)/bots-de-trading/constants'
import { useRunawayLab } from '@/app/(es)/bots-de-trading/hooks/use-runaway-lab'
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
      kind='Simulador'
      title='Un bot que olvida que ya compró'
      caption={assumptions}
    >
      <div className='flex flex-wrap items-center justify-between gap-3 px-5 pb-3'>
        <p className='text-sm text-muted-foreground'>
          El error repite la compra cada 10 segundos. Mientras no haya ningún
          control encendido, la línea azul tapa a la roja. Encienda los
          controles de uno en uno y después juntos.
        </p>
        <Button variant='outline' size='sm' onClick={onReset}>
          Volver al inicio
        </Button>
      </div>
      <ToggleList label='Controles del bot' items={items} />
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
