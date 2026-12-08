'use client'

import { ChartHeading } from '@/app/(es)/portafolio/components/chart-heading'
import { ENTRY_AMOUNT } from '@/app/(es)/portafolio/constants'
import { ReturnsNote } from '@/app/en/portafolio/components/returns-note'
import {
  ENTRY_BAR_SERIES,
  ENTRY_PATH_SERIES,
  ENTRY_SOURCES,
  SOURCES,
} from '@/app/en/portafolio/constants'
import { useEntryLab } from '@/app/en/portafolio/hooks/use-entry-lab'
import { BarsChart } from '@/components/charts/bars-chart'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const EntryLab = () => {
  const view = useEntryLab()

  return (
    <FigureFrame
      kind='Simulator'
      title='All at once or in instalments'
      caption={
        <ReturnsNote sources={ENTRY_SOURCES}>
          {view.setup} {view.evidence}
          <Cite source={SOURCES.VANGUARD_2026} />
        </ReturnsNote>
      }
    >
      <div className='px-5 pb-3'>
        <ChoiceField
          label='Index'
          options={view.asset.options}
          value={view.asset.value}
          onChange={view.asset.onChange}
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
      <ChartHeading>Balance under the two ways in</ChartHeading>
      <SeriesLegend series={ENTRY_PATH_SERIES} />
      <TrendChart
        label={view.pathLabel}
        data={view.path}
        series={ENTRY_PATH_SERIES}
        xKey='year'
        xFormat='year'
        yFormat='dollars'
        reference={ENTRY_AMOUNT}
        size='sm'
      />
      <ChartHeading>
        Lump-sum advantage by the year the money arrived
      </ChartHeading>
      <BarsChart
        label={view.barsLabel}
        data={view.bars}
        series={ENTRY_BAR_SERIES}
        xKey='inicio'
        xFormat='year'
        yFormat='signed-percent'
        size='sm'
      />
      <StatRow stats={view.stats} className='border-t' />
      <Reading>{view.reading}</Reading>
    </FigureFrame>
  )
}
