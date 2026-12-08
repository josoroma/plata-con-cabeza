'use client'

import { SeriesLegend } from '@/app/(es)/mercados-e-indices/components/series-legend'
import {
  ENTRY_SERIES,
  ENTRY_SOURCES,
} from '@/app/(es)/mercados-e-indices/constants'
import { useEntryYearLab } from '@/app/(es)/mercados-e-indices/hooks/use-entry-year-lab'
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
      kind='Laboratorio'
      title='US$1 desde el año que usted elija'
      caption={
        <>
          US$1 invertido al cierre del año anterior al de entrada, sin aportes,
          costos ni impuestos, en dólares sin descontar inflación. El S&amp;P
          500 y el MSCI Emergentes incluyen dividendos reinvertidos; el
          Nasdaq-100 mide solo el precio. Son rendimientos pasados y no
          anticipan los futuros.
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
          label='Escala del eje vertical'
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
