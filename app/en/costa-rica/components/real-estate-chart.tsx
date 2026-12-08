import {
  REAL_ESTATE_DATA,
  REAL_ESTATE_SERIES,
  SOURCES,
} from '@/app/en/costa-rica/constants'
import { BarsChart } from '@/components/charts/bars-chart'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const RealEstateChart = () => (
  <FigureFrame
    title='What a unit is worth on the books and what buyers pay for it'
    caption={
      <>
        BCR SAFI’s non-diversified real estate fund, in dollars per unit. The
        book value went from $1,008 to $1,221 when BCR SAFI bought the Parque
        Empresarial del Pacífico back from the fund, on October 27, 2026; on the
        exchange, the unit was still at $600. This is the case of a single fund.
        <Cite source={SOURCES.NACION_BCR_SAFI_2026} />
      </>
    }
  >
    <BarsChart
      label='Bar chart: book value of a unit before and after the buyback, 1,008 and 1,221 dollars, and market price, 600 dollars'
      data={REAL_ESTATE_DATA}
      series={REAL_ESTATE_SERIES}
      xKey='punto'
      yFormat='dollars'
      size='sm'
    />
  </FigureFrame>
)
