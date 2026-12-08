import { CRASH_SERIES, SOURCES } from '@/app/en/tendencia-y-momentum/constants'
import { crashData, crashLabel } from '@/app/en/tendencia-y-momentum/utils'
import { BarsChart } from '@/components/charts/bars-chart'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const CrashMonthsFigure = () => (
  <FigureFrame
    kind='Chart'
    title='The ten worst months of momentum in US stocks, 1927–2013'
    caption={
      <>
        Theoretical portfolio that buys the tenth of stocks with the best return
        over the previous twelve months and sells short the tenth with the worst
        return. The first ten months of table 2 in Daniel and Moskowitz, in date
        order.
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
