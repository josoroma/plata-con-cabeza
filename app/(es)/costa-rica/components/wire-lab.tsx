'use client'

import { LabSliders } from '@/app/(es)/costa-rica/components/lab-sliders'
import { SOURCES, WIRE_SERIES } from '@/app/(es)/costa-rica/constants'
import { useWireLab } from '@/app/(es)/costa-rica/hooks/use-wire-lab'
import { BarsChart } from '@/components/charts/bars-chart'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const WireLab = () => {
  const { fields, onReset, data, stats, reading } = useWireLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='Lo que cobra el banco por cada envío'
      caption={
        <>
          Cada barra es el total de comisiones del año si el mismo monto se
          envía en 1, 2, 4, 6, 12 o 24 transferencias; la roja es la cantidad
          que usted escogió. Tarifa de transferencia saliente del Banco Nacional
          que recopiló Wise el 11 de octubre de 2024: 0,35% del monto más $7,
          con un mínimo de $22 y un máximo de $85.
          <Cite source={SOURCES.WISE_BNCR} /> No incluye los cargos de los
          bancos intermediarios, la comisión de quien recibe ni el diferencial
          cambiario si la plata empieza en colones. El centro de ayuda de BAC no
          publica el monto de su comisión de envío.
          <Cite source={SOURCES.BAC_ENVIAR} />
        </>
      }
    >
      <LabSliders fields={fields} onReset={onReset} />
      <BarsChart
        label='Gráfico de barras: comisiones del año según cuántas transferencias se hagan con el mismo monto anual'
        data={data}
        series={WIRE_SERIES}
        xKey='envios'
        xFormat='number'
        yFormat='dollars'
        size='sm'
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
