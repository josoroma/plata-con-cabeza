'use client'

import { SliderPanel } from '@/app/(es)/etfs/components/slider-panel'
import { FEE_SERIES } from '@/app/(es)/etfs/constants'
import { useFeeDrag } from '@/app/(es)/etfs/hooks/use-fee-drag'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const FeeDragSimulator = () => {
  const { fields, data, stats, reading, label, onReset } = useFeeDrag()

  return (
    <FigureFrame
      kind='Simulador'
      title='Dos comisiones sobre el mismo índice'
      caption='Proyección en dólares con un rendimiento bruto supuesto, igual para los dos fondos y constante todos los años. La comisión sale del saldo mes a mes y los aportes entran al final de cada mes. No incluye impuestos, diferencial ni comisiones del bróker. Ilustra el efecto de la comisión; no anticipa ningún saldo.'
    >
      <SliderPanel fields={fields} onReset={onReset} />
      <SeriesLegend series={FEE_SERIES} />
      <TrendChart
        label={label}
        data={data}
        series={FEE_SERIES}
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
