'use client'

import { MarkerKey } from '@/app/(es)/estrategias/components/marker-key'
import {
  STRATEGY_CAPTION,
  STRATEGY_MARKER_KEY,
} from '@/app/(es)/estrategias/constants'
import { useStrategyLab } from '@/app/(es)/estrategias/hooks/use-strategy-lab'
import { CandleChart } from '@/components/charts/candle-chart'
import { ChartLegend } from '@/components/charts/chart-legend'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const StrategyLab = () => {
  const lab = useStrategyLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='Tres reglas en tres mercados'
      caption={STRATEGY_CAPTION}
    >
      <div className='flex flex-wrap gap-x-6 gap-y-3 px-5 pb-4'>
        <div className='flex min-w-0 flex-col gap-2'>
          <p className='text-sm text-muted-foreground'>Regla</p>
          <ChoiceField
            label='Regla'
            options={lab.strategy.options}
            value={lab.strategy.value}
            onChange={lab.strategy.onChange}
          />
        </div>
        <div className='flex min-w-0 flex-col gap-2'>
          <p className='text-sm text-muted-foreground'>Mercado</p>
          <ChoiceField
            label='Mercado'
            options={lab.regime.options}
            value={lab.regime.value}
            onChange={lab.regime.onChange}
          />
        </div>
      </div>
      <dl className='grid gap-3 px-5 pb-4 text-sm leading-6 sm:grid-cols-2'>
        <div>
          <dt className='font-medium'>La regla</dt>
          <dd className='text-muted-foreground'>{lab.rule}</dd>
        </div>
        <div>
          <dt className='font-medium'>El mercado</dt>
          <dd className='text-muted-foreground'>{lab.description}</dd>
        </div>
      </dl>
      <div className='px-1 sm:px-2'>
        <CandleChart scenario={lab.scenario} label={lab.label} height={300} />
      </div>
      <ChartLegend scenario={lab.scenario} />
      <MarkerKey items={STRATEGY_MARKER_KEY} />
      <StatRow stats={lab.stats} className='border-t' />
      <Reading>{lab.reading}</Reading>
    </FigureFrame>
  )
}
