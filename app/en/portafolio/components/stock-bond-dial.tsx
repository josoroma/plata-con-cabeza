'use client'

import { ChartHeading } from '@/app/(es)/portafolio/components/chart-heading'
import { FIRST_YEAR, LAST_YEAR } from '@/app/(es)/portafolio/constants'
import { ReturnsNote } from '@/app/en/portafolio/components/returns-note'
import {
  DIAL_FALL_SERIES,
  DIAL_RETURN_SERIES,
  DIAL_SOURCES,
} from '@/app/en/portafolio/constants'
import { useStockBondDial } from '@/app/en/portafolio/hooks/use-stock-bond-dial'
import { BarsChart } from '@/components/charts/bars-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const StockBondDial = () => {
  const view = useStockBondDial()

  return (
    <FigureFrame
      kind='Lab'
      title='From bonds only to stocks only'
      caption={
        <ReturnsNote sources={DIAL_SOURCES}>
          Mixes of a stock index with US bonds (Bloomberg US Aggregate),
          rebalanced every January, from {FIRST_YEAR} to {LAST_YEAR}. The
          coloured bar marks the chosen split.
        </ReturnsNote>
      }
    >
      <ControlGrid className='sm:items-end'>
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
        <ChoiceField
          label='Stock index'
          options={view.equity.options}
          value={view.equity.value}
          onChange={view.equity.onChange}
        />
      </ControlGrid>
      <ChartHeading>Annualised return by the weight of stocks</ChartHeading>
      <BarsChart
        label={view.returnsLabel}
        data={view.returns}
        series={DIAL_RETURN_SERIES}
        xKey='mezcla'
        yFormat='percent'
        size='sm'
      />
      <ChartHeading>Worst calendar year by the weight of stocks</ChartHeading>
      <BarsChart
        label={view.fallsLabel}
        data={view.falls}
        series={DIAL_FALL_SERIES}
        xKey='mezcla'
        yFormat='signed-percent'
        size='sm'
      />
      <StatRow stats={view.stats} className='border-t' />
      <Reading>{view.reading}</Reading>
    </FigureFrame>
  )
}
