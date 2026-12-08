'use client'

import {
  CURRENCY_SERIES,
  CURRENCY_SOURCES,
} from '@/app/(es)/portafolio/constants'
import { useCurrencyLens } from '@/app/(es)/portafolio/hooks/use-currency-lens'
import { BarsChart } from '@/components/charts/bars-chart'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const CurrencyLens = () => {
  const view = useCurrencyLens()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='El mismo resultado, medido en colones'
      caption={
        <>
          {view.caseNote} Los tipos de cambio son promedios de MONEX; el cálculo
          no incluye el diferencial del banco, comisiones ni impuestos.
          {CURRENCY_SOURCES.map((source) => (
            <Cite key={source.id} source={source} />
          ))}
        </>
      }
    >
      <ControlGrid className='lg:grid-cols-3'>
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
      <BarsChart
        label={view.chartLabel}
        data={view.bars}
        series={CURRENCY_SERIES}
        xKey='medida'
        yFormat='signed-percent'
        size='sm'
      />
      <StatRow stats={view.stats} className='border-t' />
      <Reading>{view.reading}</Reading>
      <div className='border-t px-5 py-3'>
        <Button variant='outline' size='sm' onClick={view.onReset}>
          Volver al caso real
        </Button>
      </div>
    </FigureFrame>
  )
}
