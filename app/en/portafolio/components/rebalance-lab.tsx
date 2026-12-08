'use client'

import { ChartHeading } from '@/app/(es)/portafolio/components/chart-heading'
import { ReturnsNote } from '@/app/en/portafolio/components/returns-note'
import {
  DRIFT_BALANCE_SERIES,
  DRIFT_SOURCES,
  DRIFT_WEIGHT_SERIES,
} from '@/app/en/portafolio/constants'
import { useRebalanceLab } from '@/app/en/portafolio/hooks/use-rebalance-lab'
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
      kind='Simulator'
      title='Left alone or rebalanced every January'
      caption={<ReturnsNote sources={DRIFT_SOURCES}>{view.setup}</ReturnsNote>}
    >
      <div className='px-5 pb-3'>
        <ChoiceField
          label='Stock index'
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
      <ChartHeading>Weight of stocks at the close of each year</ChartHeading>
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
      <ChartHeading>Balance of the two mixes</ChartHeading>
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
