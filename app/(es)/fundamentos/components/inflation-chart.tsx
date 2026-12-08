import {
  INFLATION_READINGS,
  INFLATION_SERIES,
  SOURCES,
} from '@/app/(es)/fundamentos/constants'
import { BarsChart } from '@/components/charts/bars-chart'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const InflationChart = () => (
  <FigureFrame
    kind='Gráfico'
    title='Inflación interanual en Costa Rica'
    caption={
      <>
        Variación del índice de precios al consumidor en doce meses, a diciembre
        de cada año. La última barra es el dato de octubre de 2026.
        <Cite source={SOURCES.INFLACION_2022} />
        <Cite source={SOURCES.INFLACION_2023} />
        <Cite source={SOURCES.INFLACION_2024} />
        <Cite source={SOURCES.INFLACION_2025} />
        <Cite source={SOURCES.EYN_INFLACION} />
      </>
    }
  >
    <BarsChart
      label='Gráfico de barras: inflación interanual de Costa Rica a diciembre de 2022, 2023, 2024 y 2025, y a octubre de 2026. Dos de los cinco datos son negativos.'
      data={INFLATION_READINGS}
      series={INFLATION_SERIES}
      xKey='period'
      yFormat='percent-fine'
      size='sm'
    />
  </FigureFrame>
)
