'use client'

import { LabSliders } from '@/app/(es)/fundamentos/components/lab-sliders'
import { WAITING_SERIES } from '@/app/(es)/fundamentos/constants'
import { useWaitingLab } from '@/app/(es)/fundamentos/hooks/use-waiting-lab'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const WaitingLab = () => {
  const { fields, data, stats, reading, onReset } = useWaitingLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='El mismo aporte, empezando hoy o después'
      caption='Mismo aporte mensual y mismo rendimiento supuesto en los dos casos, en colones, sin comisiones ni impuestos. La tasa para alcanzarlo se busca hasta 100% anual.'
    >
      <LabSliders fields={fields} onReset={onReset} />
      <SeriesLegend series={WAITING_SERIES} />
      <TrendChart
        label='Gráfico de líneas: saldo de quien empieza a aportar hoy y de quien empieza unos años después, año por año'
        data={data}
        series={WAITING_SERIES}
        xKey='year'
        xFormat='years'
        yFormat='compact'
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
