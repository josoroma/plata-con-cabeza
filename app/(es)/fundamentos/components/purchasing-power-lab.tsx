'use client'

import { LabSliders } from '@/app/(es)/fundamentos/components/lab-sliders'
import { EROSION_SERIES, SOURCES } from '@/app/(es)/fundamentos/constants'
import { usePurchasingPower } from '@/app/(es)/fundamentos/hooks/use-purchasing-power'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const PurchasingPowerLab = () => {
  const { fields, data, stats, reading, onReset } = usePurchasingPower()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='Lo que compra la misma plata con los años'
      caption={
        <>
          La inflación y el interés son supuestos que se mantienen iguales todos
          los años. El control de inflación empieza en la meta del Banco
          Central.
          <Cite source={SOURCES.NACION_TPM_2026} />
        </>
      }
    >
      <LabSliders fields={fields} onReset={onReset} />
      <SeriesLegend series={EROSION_SERIES} />
      <TrendChart
        label='Gráfico de líneas: el saldo de la cuenta en colones y lo que ese saldo compra en plata de hoy, año por año'
        data={data}
        series={EROSION_SERIES}
        xKey='year'
        xFormat='years'
        yFormat='compact'
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
