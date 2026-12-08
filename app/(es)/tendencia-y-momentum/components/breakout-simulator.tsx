'use client'

import { TradeKey } from '@/app/(es)/tendencia-y-momentum/components/trade-key'
import {
  BREAKOUT_ASSUMPTIONS,
  BREAKOUT_CAPTION,
  BREAKOUT_TRADE_KEY,
  BREAKOUT_TRADE_SERIES,
} from '@/app/(es)/tendencia-y-momentum/constants'
import { useBreakoutSimulator } from '@/app/(es)/tendencia-y-momentum/hooks/use-breakout-simulator'
import { BarsChart } from '@/components/charts/bars-chart'
import { CandleChart } from '@/components/charts/candle-chart'
import { ChartLegend } from '@/components/charts/chart-legend'
import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const BreakoutSimulator = () => {
  const lab = useBreakoutSimulator()

  return (
    <FigureFrame
      kind='Simulador'
      title='Una ruptura de canal en dos series de ejemplo'
      caption={BREAKOUT_CAPTION}
    >
      <div className='flex flex-col gap-2 px-5 pb-4'>
        <p aria-hidden className='text-sm text-muted-foreground'>
          Serie
        </p>
        <ChoiceField
          label='Serie'
          options={lab.series.options}
          value={lab.series.value}
          onChange={lab.series.onChange}
        />
        <p
          aria-live='polite'
          className='text-xs leading-5 text-muted-foreground'
        >
          {lab.description}
        </p>
      </div>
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
      <div className='flex flex-col items-start gap-3 px-5 pb-4'>
        <p className='text-xs leading-5 text-muted-foreground'>
          {BREAKOUT_ASSUMPTIONS}
        </p>
        <Button variant='outline' size='sm' onClick={lab.onReset}>
          Volver al inicio
        </Button>
      </div>
      <div className='px-1 sm:px-2'>
        <CandleChart scenario={lab.scenario} label={lab.label} height={300} />
      </div>
      <ChartLegend scenario={lab.scenario} />
      <TradeKey items={BREAKOUT_TRADE_KEY} />
      <p className='border-t px-5 pt-3 text-sm text-muted-foreground'>
        Resultado de cada operación, en orden
      </p>
      <BarsChart
        label={lab.tradeLabel}
        data={lab.tradeData}
        series={BREAKOUT_TRADE_SERIES}
        xKey='operacion'
        yFormat='signed-percent'
        size='sm'
      />
      <StatRow stats={lab.stats} className='border-t' />
      <Reading>{lab.reading}</Reading>
    </FigureFrame>
  )
}
