'use client'

import { LabSliders } from '@/app/(es)/fundamentos/components/lab-sliders'
import { GROWTH_SERIES } from '@/app/(es)/fundamentos/constants'
import { useGrowthSimulator } from '@/app/(es)/fundamentos/hooks/use-growth-simulator'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const GrowthSimulator = () => {
  const { fields, data, stats, reading, onReset } = useGrowthSimulator()

  return (
    <FigureFrame
      kind='Simulador'
      title='Aportes, tiempo y rendimiento'
      caption='Proyección en colones con rendimiento e inflación fijos, sin comisiones ni impuestos. Los aportes entran al final de cada mes y no se ajustan por inflación. El resultado ilustra el efecto del tiempo; no anticipa un saldo.'
    >
      <LabSliders fields={fields} onReset={onReset} />
      <SeriesLegend series={GROWTH_SERIES} />
      <TrendChart
        label='Gráfico de líneas: saldo proyectado, monto aportado y saldo en plata de hoy, año por año'
        data={data}
        series={GROWTH_SERIES}
        xKey='year'
        xFormat='years'
        yFormat='compact'
        size='lg'
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
