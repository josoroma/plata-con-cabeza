'use client'

import { LabSliders } from '@/app/(es)/costa-rica/components/lab-sliders'
import { FX_SERIES, SOURCES } from '@/app/(es)/costa-rica/constants'
import { useFxLab } from '@/app/(es)/costa-rica/hooks/use-fx-lab'
import { BarsChart } from '@/components/charts/bars-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const FxLab = () => {
  const { start, fields, onReset, data, stats, reading } = useFxLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='Una inversión en dólares, medida en colones'
      caption={
        <>
          Las barras son el promedio ponderado de Monex en cada fecha: ₡696,76
          el 21 de junio de 2022, ₡597,34 al cierre de 2022, ₡523,46 al cierre
          de 2023 y ₡497,07 el 2 de enero de 2026.
          <Cite source={SOURCES.EF_TIPO_DE_CAMBIO_2022} />
          <Cite source={SOURCES.EF_TIPO_DE_CAMBIO_2023} />
          <Cite source={SOURCES.OBSERVADOR_DOLAR_2026_12} /> El tipo de cambio
          al vender empieza en ₡442,68, el promedio del 4 de diciembre de 2026.
          <Cite source={SOURCES.NACION_TIPO_DE_CAMBIO_2026_12} /> El rendimiento
          en dólares es un supuesto, no un pronóstico. El cálculo no incluye el
          diferencial de la ventanilla, que el 5 de diciembre de 2026 era de al
          menos ₡12,50 por dólar en los bancos estatales.
          <Cite source={SOURCES.NACION_TIPO_DE_CAMBIO_2026_12} />
        </>
      }
    >
      <div className='px-5 pb-4'>
        <ChoiceField
          label='Fecha en que compró los dólares'
          options={start.options}
          value={start.value}
          onChange={start.onChange}
        />
      </div>
      <LabSliders fields={fields} onReset={onReset} />
      <BarsChart
        label='Gráfico de barras: colones por dólar en Monex en cuatro fechas de compra y el tipo de cambio escogido para vender'
        data={data}
        series={FX_SERIES}
        xKey='fecha'
        yFormat='price'
        size='sm'
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
