'use client'

import { ChartHeading } from '@/app/(es)/portafolio/components/chart-heading'
import { FIRST_YEAR, LAST_YEAR } from '@/app/(es)/portafolio/constants'
import { ReturnsNote } from '@/app/en/portafolio/components/returns-note'
import { BUILDER_SERIES, BUILDER_SOURCES } from '@/app/en/portafolio/constants'
import { useAllocationBuilder } from '@/app/en/portafolio/hooks/use-allocation-builder'
import { DonutChart } from '@/components/charts/donut-chart'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { cn } from '@/lib/utils'

export const AllocationBuilder = () => {
  const view = useAllocationBuilder()

  return (
    <FigureFrame
      kind='Lab'
      title='Build a mix and see how it did'
      caption={
        <ReturnsNote sources={BUILDER_SOURCES}>
          Mix rebalanced every January, from {FIRST_YEAR} to {LAST_YEAR}. The
          percentages always add up to 100%: when you move one, the others
          adjust in proportion. The Nasdaq-100 measures price only, without
          dividends, and Treasury bills use their average rate for each year.
          The buttons illustrate the calculation; none of those mixes is a
          suggestion.
        </ReturnsNote>
      }
    >
      <ul aria-label='Example mixes' className='flex flex-wrap gap-2 px-5 pb-4'>
        {view.presets.map((preset) => (
          <li key={preset.id}>
            <button
              type='button'
              aria-pressed={preset.isActive}
              onClick={preset.onSelect}
              className={cn(
                'rounded-full px-3 py-1 text-sm ring-1 ring-foreground/10 transition-colors outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                preset.isActive &&
                  'bg-signal/15 text-foreground ring-signal/60 hover:bg-signal/15',
              )}
            >
              {preset.label}
            </button>
          </li>
        ))}
      </ul>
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
      <DonutChart
        label={view.donutLabel}
        slices={view.slices}
        format='percent'
      />
      <ChartHeading>
        Growth of $1 invested at the start of {FIRST_YEAR}
      </ChartHeading>
      <SeriesLegend series={BUILDER_SERIES} />
      <TrendChart
        label={view.chartLabel}
        data={view.growth}
        series={BUILDER_SERIES}
        xKey='year'
        xFormat='year'
        yFormat='dollars-cents'
      />
      <StatRow stats={view.stats} className='border-t sm:grid-cols-3' />
      <Reading>{view.reading}</Reading>
    </FigureFrame>
  )
}
