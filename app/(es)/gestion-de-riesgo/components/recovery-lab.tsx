'use client'

import { SeriesLegend } from '@/app/(es)/gestion-de-riesgo/components/series-legend'
import {
  RECOVERY_BAR_SERIES,
  RECOVERY_BARS_LABEL,
  RECOVERY_LEGEND,
  RECOVERY_PATH_LABEL,
  RECOVERY_PATH_SERIES,
} from '@/app/(es)/gestion-de-riesgo/constants'
import { useRecoveryLab } from '@/app/(es)/gestion-de-riesgo/hooks/use-recovery-lab'
import { BarsChart } from '@/components/charts/bars-chart'
import { TrendChart } from '@/components/charts/trend-chart'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const RecoveryLab = () => {
  const { fields, bars, path, stats, reading } = useRecoveryLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='Lo que hay que ganar para volver'
      caption='El rendimiento anual es un supuesto para hacer la cuenta, sin aportes ni retiros. No describe lo que va a rendir ninguna inversión.'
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
      <div className='grid border-t pt-3 sm:grid-cols-2'>
        <div>
          <p className='px-5 text-xs text-muted-foreground'>
            Ganancia necesaria según la pérdida
          </p>
          <BarsChart
            label={RECOVERY_BARS_LABEL}
            data={bars}
            series={RECOVERY_BAR_SERIES}
            xKey='level'
            yFormat='percent'
            size='sm'
          />
        </div>
        <div>
          <p className='px-5 text-xs text-muted-foreground'>
            Valor de la cuenta, año por año
          </p>
          <TrendChart
            label={RECOVERY_PATH_LABEL}
            data={path}
            series={RECOVERY_PATH_SERIES}
            xKey='year'
            yFormat='percent'
            xFormat='years'
            reference={1}
            size='sm'
          />
        </div>
      </div>
      <SeriesLegend items={RECOVERY_LEGEND} />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
