import {
  CRASH_SERIES,
  SOURCES,
} from '@/app/(es)/tendencia-y-momentum/constants'
import { crashData, crashLabel } from '@/app/(es)/tendencia-y-momentum/utils'
import { BarsChart } from '@/components/charts/bars-chart'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const CrashMonthsFigure = () => (
  <FigureFrame
    kind='Gráfico'
    title='Los diez peores meses del momentum en acciones de Estados Unidos, 1927–2013'
    caption={
      <>
        Cartera teórica que compra la décima parte de las acciones con mejor
        rendimiento en los doce meses anteriores y vende en corto la décima
        parte con peor rendimiento. Los diez primeros meses de la tabla 2 de
        Daniel y Moskowitz, en orden de fecha.
        <Cite source={SOURCES.DANIEL_MOSKOWITZ_2014} />
      </>
    }
  >
    <BarsChart
      label={crashLabel()}
      data={crashData()}
      series={CRASH_SERIES}
      xKey='periodo'
      yFormat='percent'
      size='sm'
    />
  </FigureFrame>
)
