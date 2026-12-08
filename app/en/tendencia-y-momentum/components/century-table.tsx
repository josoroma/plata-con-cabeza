import {
  CENTURY_COLUMNS,
  SOURCES,
} from '@/app/en/tendencia-y-momentum/constants'
import { centuryRows } from '@/app/en/tendencia-y-momentum/utils'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const CenturyTable = () => (
  <FigureFrame
    kind='Comparison'
    title='A 60/40 portfolio with and without a fifth in trend, 1880–2013'
    caption={
      <>
        AQR simulation with data from January 1880 to December 2013. The 60/40
        portfolio is split between US stocks and bonds; the trend part is the
        strategy simulated in the same document. These figures come from a
        simulation, not from the results of a real account.
        <Cite source={SOURCES.AQR_CENTURY_2014} />
      </>
    }
  >
    <CompareTable
      caption='Return, volatility, maximum drawdown and Sharpe ratio of a 60/40 portfolio alone and with 20% in trend, from 1880 to 2013'
      rowHeader='Measure'
      columns={CENTURY_COLUMNS}
      rows={centuryRows()}
    />
  </FigureFrame>
)
