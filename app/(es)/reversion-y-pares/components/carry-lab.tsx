'use client'

import { LabSliders } from '@/app/(es)/reversion-y-pares/components/lab-sliders'
import { CARRY_SERIES } from '@/app/(es)/reversion-y-pares/constants'
import { useCarryLab } from '@/app/(es)/reversion-y-pares/hooks/use-carry-lab'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const CarryLab = () => {
  const lab = useCarryLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='Un año de ahorro en colones o en dólares'
      caption='Cálculo de ejemplo: lo que devuelve un depósito a un año en cada moneda después de la retención, medido en colones al vencimiento, según cuánto varíe el dólar en ese año. La línea punteada marca el monto depositado. No incluye la diferencia entre el precio de compra y el de venta del dólar en ventanilla.'
    >
      <LabSliders fields={lab.fields} onReset={lab.onReset} />
      <p className='px-5 pb-4 text-xs leading-5 text-muted-foreground'>
        {lab.assumptions}
      </p>
      <TrendChart
        label='Lo que deja un año de ahorro en colones y en dólares, medido en colones, según la variación del dólar en el año'
        data={lab.curve}
        series={CARRY_SERIES}
        xKey='variacion'
        xFormat='signed-percent'
        yFormat='colones'
        fitY
        reference={lab.deposited}
      />
      <SeriesLegend series={CARRY_SERIES} />
      <StatRow stats={lab.stats} className='border-t' />
      <Reading>{lab.reading}</Reading>
    </FigureFrame>
  )
}
