import { growthData } from '@/app/(es)/utils'
import { GROWTH_SERIES } from '@/app/en/constants'
import { growthReading, growthStats } from '@/app/en/utils'
import { TrendChart } from '@/components/charts/trend-chart'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { RETURN_SOURCES_EN } from '@/lib/data/constants'

export const GrowthFigure = () => (
  <FigureFrame
    kind='Chart'
    title='USD 100 in the S&P 500 with dividends, 1990 to 2025'
    caption={
      <>
        Nominal return in dollars, with dividends reinvested, before costs and
        taxes.
        <Cite source={RETURN_SOURCES_EN.SP500_TR} /> What happened in those
        years does not say what will happen in the next ones.
      </>
    }
  >
    <TrendChart
      label='Value of 100 dollars invested in the S&P 500 with dividends reinvested, year by year, from 1990 to 2025'
      data={growthData()}
      series={GROWTH_SERIES}
      xKey='year'
      yFormat='dollars'
    />
    <StatRow stats={growthStats()} className='border-t' />
    <Reading>{growthReading()}</Reading>
  </FigureFrame>
)
