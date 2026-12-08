'use client'

import { SeriesLegend } from '@/app/(es)/gestion-de-riesgo/components/series-legend'
import {
  LEVERAGE_CHART_LABEL,
  LEVERAGE_LEGEND,
  LEVERAGE_SERIES,
} from '@/app/(es)/gestion-de-riesgo/constants'
import { useLeverageLab } from '@/app/(es)/gestion-de-riesgo/hooks/use-leverage-lab'
import { TrendChart } from '@/components/charts/trend-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const LeverageLab = () => {
  const { fields, protection, data, stats, reading, onReset } = useLeverageLab()

  return (
    <FigureFrame
      kind='Simulador'
      title='Cuándo vende la plataforma por usted'
      caption='Precios inventados para la lección, con un hueco antes de la sesión 14. El simulador usa solo el cierre de cada sesión: la plataforma vende al cierre de la primera sesión en que la cuenta queda bajo el mínimo.'
    >
      <div className='flex flex-wrap items-center justify-between gap-3 px-5 pb-4'>
        <ChoiceField
          label='Protección de saldo negativo'
          options={protection.options}
          value={protection.value}
          onChange={protection.onChange}
        />
        <Button variant='outline' size='sm' onClick={onReset}>
          Volver al inicio
        </Button>
      </div>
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
          label={LEVERAGE_CHART_LABEL}
          data={data}
          series={LEVERAGE_SERIES}
          xKey='session'
          yFormat='percent'
          xFormat='number'
          reference={0}
        />
      </div>
      <SeriesLegend items={LEVERAGE_LEGEND} />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
