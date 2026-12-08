'use client'

import { SeriesLegend } from '@/app/(es)/gestion-de-riesgo/components/series-legend'
import {
  KELLY_CHART_LABEL,
  KELLY_LEGEND,
  KELLY_SERIES,
} from '@/app/en/gestion-de-riesgo/constants'
import { useKellyLab } from '@/app/en/gestion-de-riesgo/hooks/use-kelly-lab'
import { TrendChart } from '@/components/charts/trend-chart'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const KellyLab = () => {
  const { fields, data, stats, reading } = useKellyLab()

  return (
    <FigureFrame
      kind='Lab'
      title='How much the account grows depending on what it risks'
      caption='The curve measures the expected compound growth per trade and assumes the win rate and the win/loss ratio are known exactly. In trading both are estimated with error.'
    >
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
          label={KELLY_CHART_LABEL}
          data={data}
          series={KELLY_SERIES}
          xKey='fraction'
          yFormat='percent-fine'
          xFormat='percent'
          reference={0}
        />
      </div>
      <SeriesLegend items={KELLY_LEGEND} />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
