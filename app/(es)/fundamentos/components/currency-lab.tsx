'use client'

import { LabSliders } from '@/app/(es)/fundamentos/components/lab-sliders'
import { CURRENCY_SERIES, SOURCES } from '@/app/(es)/fundamentos/constants'
import { useCurrencyLab } from '@/app/(es)/fundamentos/hooks/use-currency-lab'
import { BarsChart } from '@/components/charts/bars-chart'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const CurrencyLab = () => {
  const { fields, data, stats, reading, onReset } = useCurrencyLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='Ahorrar en dólares y gastar en colones'
      caption={
        <>
          Cada barra es la misma suma cambiada a dólares en una fecha distinta,
          al promedio ponderado de Monex de ese día, y vendida al tipo de cambio
          que usted elige.
          <Cite source={SOURCES.TC_EL_FINANCIERO_2022} />
          <Cite source={SOURCES.TC_EL_FINANCIERO_2023} />
          <Cite source={SOURCES.TC_OBSERVADOR_2026} /> El control va de ₡440 a
          ₡700, un rango que incluye el mínimo y el máximo históricos de Monex.
          <Cite source={SOURCES.TC_LA_NACION_2026} /> La cuenta no incluye
          intereses ni el diferencial entre compra y venta.
        </>
      }
    >
      <LabSliders fields={fields} onReset={onReset} />
      <BarsChart
        label='Gráfico de barras: ganancia o pérdida en colones de un ahorro pasado a dólares en cuatro fechas, según el tipo de cambio de venta'
        data={data}
        series={CURRENCY_SERIES}
        xKey='label'
        yFormat='compact'
        size='sm'
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
