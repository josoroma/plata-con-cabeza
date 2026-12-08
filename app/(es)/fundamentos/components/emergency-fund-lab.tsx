'use client'

import { LabSliders } from '@/app/(es)/fundamentos/components/lab-sliders'
import { EMERGENCY_SERIES } from '@/app/(es)/fundamentos/constants'
import { useEmergencyFund } from '@/app/(es)/fundamentos/hooks/use-emergency-fund'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const EmergencyFundLab = () => {
  const { fields, data, stats, reading, onReset } = useEmergencyFund()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='Su fondo de emergencia'
      caption='La cuenta no suma intereses: en este fondo pesa más poder sacar la plata que lo que rinde. Lo que usted mueve aquí no sale de su navegador.'
    >
      <LabSliders fields={fields} onReset={onReset} />
      <SeriesLegend series={EMERGENCY_SERIES} />
      <TrendChart
        label='Gráfico de líneas: el fondo de emergencia en colones mes a mes, comparado con la meta'
        data={data}
        series={EMERGENCY_SERIES}
        xKey='month'
        yFormat='compact'
        size='sm'
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
