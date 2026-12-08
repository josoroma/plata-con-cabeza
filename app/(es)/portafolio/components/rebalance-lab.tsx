'use client'

import { ChartHeading } from '@/app/(es)/portafolio/components/chart-heading'
import { ReturnsNote } from '@/app/(es)/portafolio/components/returns-note'
import {
  DRIFT_BALANCE_SERIES,
  DRIFT_SOURCES,
  DRIFT_WEIGHT_SERIES,
} from '@/app/(es)/portafolio/constants'
import { useRebalanceLab } from '@/app/(es)/portafolio/hooks/use-rebalance-lab'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const RebalanceLab = () => {
  const view = useRebalanceLab()

  return (
    <FigureFrame
      kind='Simulador'
      title='Sin tocar o rebalanceada cada enero'
      caption={<ReturnsNote sources={DRIFT_SOURCES}>{view.setup}</ReturnsNote>}
    >
      <div className='px-5 pb-3'>
        <ChoiceField
          label='Índice de acciones'
          options={view.equity.options}
          value={view.equity.value}
          onChange={view.equity.onChange}
        />
      </div>
      <ControlGrid>
        {view.fields.map((field) => (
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
      <ChartHeading>Peso de las acciones al cierre de cada año</ChartHeading>
      <SeriesLegend series={DRIFT_WEIGHT_SERIES} />
      <TrendChart
        label={view.weightsLabel}
        data={view.weights}
        series={DRIFT_WEIGHT_SERIES}
        xKey='year'
        xFormat='year'
        yFormat='percent'
        size='sm'
      />
      <ChartHeading>Saldo de las dos mezclas</ChartHeading>
      <SeriesLegend series={DRIFT_BALANCE_SERIES} />
      <TrendChart
        label={view.balancesLabel}
        data={view.balances}
        series={DRIFT_BALANCE_SERIES}
        xKey='year'
        xFormat='year'
        yFormat='dollars'
        size='sm'
      />
      <StatRow stats={view.stats} className='border-t sm:grid-cols-3' />
      <Reading>{view.reading}</Reading>
    </FigureFrame>
  )
}
