import { LIVE_SERIES, SOURCES } from '@/app/(es)/tendencia-y-momentum/constants'
import {
  liveFacts,
  liveRecordData,
  liveRecordLabel,
} from '@/app/(es)/tendencia-y-momentum/utils'
import { BarsChart } from '@/components/charts/bars-chart'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const LiveRecordFigure = () => {
  const facts = liveFacts()

  return (
    <FigureFrame
      kind='Gráfico'
      title='Dos índices de fondos de futuros administrados, resultado por año'
      caption={
        <>
          2008 es el Barclay CTA Index, según una nota de prensa.
          <Cite source={SOURCES.BARCLAY_CTA_2008} /> Los demás años son del SG
          Trend Index: 2022, según prensa especializada;
          <Cite source={SOURCES.FULLFX_2022} /> 2024, según Alternatives Watch;
          <Cite source={SOURCES.SG_TREND_2025_H1} /> 2025, según una gestora de
          fondos de tendencia,
          <Cite source={SOURCES.SG_TREND_2025} /> y 2026, hasta el{' '}
          {facts.date2026}, según una estimación provisional de Société
          Générale.
          <Cite source={SOURCES.SG_TREND_2026} /> Las cifras de 2008, 2022, 2024
          y 2025 son aproximadas. El resultado de 2023 no se pudo confirmar y no
          aparece. Tampoco se pudo confirmar la moneda de las cifras ni si
          descuentan todas las comisiones.
        </>
      }
    >
      <BarsChart
        label={liveRecordLabel()}
        data={liveRecordData()}
        series={LIVE_SERIES}
        xKey='periodo'
        yFormat='percent'
        size='sm'
      />
    </FigureFrame>
  )
}
