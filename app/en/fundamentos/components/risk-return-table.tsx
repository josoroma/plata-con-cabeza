import { RISK_RETURN_COLUMNS, SOURCES } from '@/app/en/fundamentos/constants'
import { returnsPeriod, riskReturnRows } from '@/app/en/fundamentos/utils'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const RiskReturnTable = () => (
  <FigureFrame
    kind='Comparison'
    title='What each asset returned and what you had to sit through'
    caption={
      <>
        Compound annual return in dollars from {returnsPeriod()}, by calendar
        year, before costs and taxes. The inflation subtracted is US inflation.
        Volatility is the standard deviation of the annual returns. Treasury
        bills are measured with each year’s average rate. These are past results
        and do not predict the ones to come.
        <Cite source={SOURCES.DAMODARAN} />
        <Cite source={SOURCES.NOVEL_INVESTOR} />
        <Cite source={SOURCES.SP500_TR} />
        <Cite source={SOURCES.MSCI_WORLD} />
        <Cite source={SOURCES.MSCI_ACWI} />
        <Cite source={SOURCES.FRED_CPI} />
      </>
    }
  >
    <CompareTable
      caption='Annual return, return after inflation, volatility, worst year and losing years of five kinds of assets in dollars'
      rowHeader='Asset'
      columns={RISK_RETURN_COLUMNS}
      rows={riskReturnRows()}
    />
  </FigureFrame>
)
