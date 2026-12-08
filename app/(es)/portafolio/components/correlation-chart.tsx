import { ReturnsNote } from '@/app/(es)/portafolio/components/returns-note'
import {
  BUILDER_SOURCES,
  CORRELATION_SERIES,
  FIRST_YEAR,
  LAST_YEAR,
} from '@/app/(es)/portafolio/constants'
import { correlationView } from '@/app/(es)/portafolio/utils'
import { BarsChart } from '@/components/charts/bars-chart'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const CorrelationChart = () => {
  const view = correlationView()

  return (
    <FigureFrame
      kind='Gráfico'
      title='Qué tan parecido se movió cada activo al S&P 500'
      caption={
        <ReturnsNote sources={BUILDER_SOURCES}>
          Correlación entre los rendimientos de cada año calendario y los del
          S&amp;P 500, de {FIRST_YEAR} a {LAST_YEAR}: 1 es moverse igual y 0, no
          tener relación. El Nasdaq-100 mide solo el precio, y las letras del
          Tesoro, su tasa promedio de cada año.
        </ReturnsNote>
      }
    >
      <BarsChart
        label={view.label}
        data={view.bars}
        series={CORRELATION_SERIES}
        xKey='activo'
        yFormat='decimal'
      />
    </FigureFrame>
  )
}
