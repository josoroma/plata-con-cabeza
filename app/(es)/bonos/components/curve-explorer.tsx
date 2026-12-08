'use client'

import { CURVE_SERIES, SOURCES } from '@/app/(es)/bonos/constants'
import { useCurveExplorer } from '@/app/(es)/bonos/hooks/use-curve-explorer'
import { TrendChart } from '@/components/charts/trend-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const CurveExplorer = () => {
  const { choice, data, reference, label, stats, reading } = useCurveExplorer()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='La curva del Tesoro de Estados Unidos, de 2021 a 2026'
      caption={
        <>
          Rendimiento anual de las letras y bonos del Tesoro al cierre de cada
          año y al 3 de diciembre de 2026, a vencimiento constante.
          <Cite source={SOURCES.FRED_TREASURY} /> La línea punteada es el techo
          del rango que fijaba la Reserva Federal ese día.
          <Cite source={SOURCES.FED_OPEN_MARKET} />
        </>
      }
    >
      <div className='px-5 pb-3'>
        <ChoiceField
          label='Fecha de la curva'
          options={choice.options}
          value={choice.value}
          onChange={choice.onChange}
        />
      </div>
      <TrendChart
        label={label}
        data={data}
        series={CURVE_SERIES}
        xKey='maturity'
        yFormat='percent-fine'
        reference={reference}
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
