'use client'

import { LabSliders } from '@/app/(es)/costa-rica/components/lab-sliders'
import { NET_RETURN_SERIES, SOURCES } from '@/app/(es)/costa-rica/constants'
import { useNetReturnLab } from '@/app/(es)/costa-rica/hooks/use-net-return-lab'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const NetReturnLab = () => {
  const { fields, domicile, onReset, reference, data, stats, reading } =
    useNetReturnLab()

  return (
    <FigureFrame
      kind='Simulador'
      title='Un CDP en dólares contra un fondo comprado afuera'
      caption={
        <>
          Una proyección con supuestos, no un pronóstico. El CDP se renueva cada
          año a la misma tasa y reinvierte los intereses después de la retención
          de 15%.
          <Cite source={SOURCES.LEY_9635} /> La tasa de partida, 4,7%, es el
          promedio bruto a 12 meses en dólares de setiembre de 2026.
          <Cite source={SOURCES.BCCR_IMCE_2026_10} /> El fondo empieza con el
          monto menos un envío desde el Banco Nacional (0,35% más $7, con un
          mínimo de $22 y un máximo de $85, tarifa de 2024), y a cada año de la
          curva se le restan $42 por traer la plata de vuelta: $25 de
          transferencia saliente en Schwab y $17 por recibirla en el Banco
          Nacional.
          <Cite source={SOURCES.WISE_BNCR} />
          <Cite source={SOURCES.SCHWAB_CUENTA} /> En Interactive Brokers, los
          dos primeros retiros de cada mes son gratis; en Hapi, retirar por
          transferencia internacional cuesta $20.
          <Cite source={SOURCES.IBKR_OTROS_CARGOS} />
          <Cite source={SOURCES.HAPI_COMISIONES} /> El rendimiento total del
          fondo, la parte que paga en dividendos y su gasto anual son supuestos;
          los dividendos se reinvierten después de la retención de Estados
          Unidos: 30% en un ETF domiciliado allá y 15% dentro de uno irlandés.
          <Cite source={SOURCES.IRS_NO_RESIDENTES} />
          <Cite source={SOURCES.SSGA_UCITS} /> El cálculo no incluye el tipo de
          cambio, el impuesto sucesorio, las comisiones por orden ni lo que
          cambiaría si se aprueba el expediente 25.796.
        </>
      }
    >
      <div className='px-5 pb-4'>
        <ChoiceField
          label='Domicilio del fondo'
          options={domicile.options}
          value={domicile.value}
          onChange={domicile.onChange}
        />
      </div>
      <LabSliders fields={fields} onReset={onReset} />
      <SeriesLegend series={NET_RETURN_SERIES} />
      <TrendChart
        label='Gráfico de líneas: saldo de un CDP en dólares y de un fondo comprado afuera, año por año, después de impuestos, gastos y transferencias, con el monto inicial como línea de referencia'
        data={data}
        series={NET_RETURN_SERIES}
        xKey='ano'
        xFormat='number'
        yFormat='dollars'
        size='sm'
        reference={reference}
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
