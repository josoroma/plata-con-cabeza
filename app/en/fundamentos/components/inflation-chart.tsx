import {
  INFLATION_READINGS,
  INFLATION_SERIES,
  SOURCES,
} from '@/app/en/fundamentos/constants'
import { BarsChart } from '@/components/charts/bars-chart'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const InflationChart = () => (
  <FigureFrame
    kind='Chart'
    title='Year-on-year inflation in Costa Rica'
    caption={
      <>
        Twelve-month change in the consumer price index, to December of each
        year. The last bar is the October 2026 figure.
        <Cite source={SOURCES.INFLACION_2022} />
        <Cite source={SOURCES.INFLACION_2023} />
        <Cite source={SOURCES.INFLACION_2024} />
        <Cite source={SOURCES.INFLACION_2025} />
        <Cite source={SOURCES.EYN_INFLACION} />
      </>
    }
  >
    <BarsChart
      label='Bar chart: Costa Rica’s year-on-year inflation to December 2022, 2023, 2024 and 2025, and to October 2026. Two of the five figures are negative.'
      data={INFLATION_READINGS}
      series={INFLATION_SERIES}
      xKey='period'
      yFormat='percent-fine'
      size='sm'
    />
  </FigureFrame>
)
