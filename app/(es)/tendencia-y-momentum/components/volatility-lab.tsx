'use client'

import {
  VOLATILITY_ASSUMPTIONS,
  VOLATILITY_SERIES,
} from '@/app/(es)/tendencia-y-momentum/constants'
import { useVolatilityLab } from '@/app/(es)/tendencia-y-momentum/hooks/use-volatility-lab'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const VolatilityLab = () => {
  const lab = useVolatilityLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='Tamaño fijo o tamaño por volatilidad'
      caption={lab.caption}
    >
      <ControlGrid>
        {lab.fields.map((field) => (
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
      <div className='flex flex-col items-start gap-3 px-5 pb-4'>
        <p className='text-xs leading-5 text-muted-foreground'>
          {VOLATILITY_ASSUMPTIONS}
        </p>
        <Button variant='outline' size='sm' onClick={lab.onReset}>
          Volver al inicio
        </Button>
      </div>
      <p className='border-t px-5 pt-3 pb-1 text-sm text-muted-foreground'>
        Valor de la cuenta
      </p>
      <SeriesLegend series={VOLATILITY_SERIES} />
      <TrendChart
        label={lab.equityLabel}
        data={lab.equity}
        series={VOLATILITY_SERIES}
        xKey='sesion'
        xFormat='number'
        yFormat='dollars'
        fitY
      />
      <p className='px-5 pt-1 text-sm text-muted-foreground'>
        Caída desde el máximo anterior
      </p>
      <TrendChart
        label={lab.drawdownLabel}
        data={lab.drawdown}
        series={VOLATILITY_SERIES}
        xKey='sesion'
        xFormat='number'
        yFormat='percent'
        size='sm'
        fitY
      />
      <StatRow stats={lab.stats} className='border-t' />
      <Reading>{lab.reading}</Reading>
    </FigureFrame>
  )
}
