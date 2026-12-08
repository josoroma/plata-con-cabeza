'use client'

import { SeriesLegend } from '@/app/(es)/mercados-e-indices/components/series-legend'
import {
  ENTRY_SERIES,
  ENTRY_SOURCES,
} from '@/app/en/mercados-e-indices/constants'
import { useEntryYearLab } from '@/app/en/mercados-e-indices/hooks/use-entry-year-lab'
import { TrendChart } from '@/components/charts/trend-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const EntryYearLab = () => {
  const lab = useEntryYearLab()

  return (
    <FigureFrame
      kind='Lab'
      title='$1 from the year you choose'
      caption={
        <>
          $1 invested at the close of the year before the entry year, with no
          further contributions, costs or taxes, in dollars not adjusted for
          inflation. The S&amp;P 500 and the MSCI Emerging Markets include
          reinvested dividends; the Nasdaq-100 measures only price. These are
          past returns and do not predict future ones.
          {ENTRY_SOURCES.map((source) => (
            <Cite key={source.id} source={source} />
          ))}
        </>
      }
    >
      <ControlGrid className='sm:items-end'>
        <SliderField
          label={lab.field.label}
          display={lab.field.display}
          value={lab.field.value}
          min={lab.field.min}
          max={lab.field.max}
          step={lab.field.step}
          onChange={lab.field.onChange}
        />
        <ChoiceField
          label='Vertical axis scale'
          options={lab.scale.options}
          value={lab.scale.value}
          onChange={lab.scale.onChange}
        />
      </ControlGrid>
      <SeriesLegend items={lab.legend} />
      <TrendChart
        label={lab.label}
        data={lab.data}
        series={ENTRY_SERIES}
        xKey='year'
        yFormat='dollars-cents'
        size='lg'
        logScale={lab.isLog}
        reference={1}
      />
      <StatRow stats={lab.stats} className='border-t' />
      <Reading>{lab.reading}</Reading>
    </FigureFrame>
  )
}
