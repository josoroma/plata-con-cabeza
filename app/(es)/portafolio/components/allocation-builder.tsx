'use client'

import { ChartHeading } from '@/app/(es)/portafolio/components/chart-heading'
import { ReturnsNote } from '@/app/(es)/portafolio/components/returns-note'
import {
  BUILDER_SERIES,
  BUILDER_SOURCES,
  FIRST_YEAR,
  LAST_YEAR,
} from '@/app/(es)/portafolio/constants'
import { useAllocationBuilder } from '@/app/(es)/portafolio/hooks/use-allocation-builder'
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
      kind='Laboratorio'
      title='Arme una mezcla y vea cómo le fue'
      caption={
        <ReturnsNote sources={BUILDER_SOURCES}>
          Mezcla rebalanceada cada enero, de {FIRST_YEAR} a {LAST_YEAR}. Los
          porcentajes siempre suman 100%: al mover uno, los demás se ajustan en
          proporción. El Nasdaq-100 mide solo el precio, sin dividendos, y las
          letras del Tesoro usan su tasa promedio de cada año. Los botones
          ilustran el cálculo; ninguna de esas mezclas es una sugerencia.
        </ReturnsNote>
      }
    >
      <ul
        aria-label='Mezclas de ejemplo'
        className='flex flex-wrap gap-2 px-5 pb-4'
      >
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
        Crecimiento de US$1 invertido a inicios de {FIRST_YEAR}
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
