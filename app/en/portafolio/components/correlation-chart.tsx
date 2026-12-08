import { FIRST_YEAR, LAST_YEAR } from '@/app/(es)/portafolio/constants'
import { ReturnsNote } from '@/app/en/portafolio/components/returns-note'
import {
  BUILDER_SOURCES,
  CORRELATION_SERIES,
} from '@/app/en/portafolio/constants'
import { correlationView } from '@/app/en/portafolio/utils'
import { BarsChart } from '@/components/charts/bars-chart'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const CorrelationChart = () => {
  const view = correlationView()

  return (
    <FigureFrame
      kind='Chart'
      title='How closely each asset moved with the S&P 500'
      caption={
        <ReturnsNote sources={BUILDER_SOURCES}>
          Correlation between the returns of each calendar year and those of the
          S&amp;P 500, from {FIRST_YEAR} to {LAST_YEAR}: 1 means moving the same
          way and 0, no relationship. The Nasdaq-100 measures price only, and
          Treasury bills, their average rate for each year.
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
