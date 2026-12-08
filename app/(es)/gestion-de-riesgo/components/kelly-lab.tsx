'use client'

import { SeriesLegend } from '@/app/(es)/gestion-de-riesgo/components/series-legend'
import {
  KELLY_CHART_LABEL,
  KELLY_LEGEND,
  KELLY_SERIES,
} from '@/app/(es)/gestion-de-riesgo/constants'
import { useKellyLab } from '@/app/(es)/gestion-de-riesgo/hooks/use-kelly-lab'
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
      kind='Laboratorio'
      title='Cuánto crece la cuenta según lo que arriesga'
      caption='La curva mide el crecimiento compuesto esperado por operación y supone que la tasa de aciertos y la relación ganancia/pérdida se conocen con exactitud. En trading las dos se estiman con error.'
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
