import { IndexComparison } from '@/app/en/mercados-e-indices/components/index-comparison'
import { SOURCES, TERMS } from '@/app/en/mercados-e-indices/constants'
import { nasdaqFacts } from '@/app/en/mercados-e-indices/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const NasdaqSection = () => {
  const facts = nasdaqFacts()

  return (
    <LessonSection id='nasdaq100' title='The Nasdaq-100 leaves out the banks'>
      <Prose>
        <p>
          A hundred of the largest non-financial companies with their main
          listing on the Nasdaq exchange make up the Nasdaq-100. Financial
          companies, such as banks and insurers, go in a separate index. A
          company listed on the New York Stock Exchange does not get in either,
          however large it is.
          <Cite source={SOURCES.NASDAQ100_PRICE} />
        </p>
        <p>
          The name says nothing about technology, and the list is not limited to
          it: on {facts.asOf}, Walmart was among the ten largest holdings and
          Costco was in position {facts.costcoRank}. Even so, most of the
          fifteen largest holdings were technology, chip and internet companies.
          <Cite source={SOURCES.STOCKANALYSIS_QQQ_CARTERA} />
        </p>
        <p>
          The weights follow market capitalisation, with one change: the index
          caps the largest companies so that none weighs too much, and it
          adjusts the weights every quarter. The list of companies is rebuilt
          once a year, in December.
          <Cite source={SOURCES.NASDAQ100_PRICE} />
          <Cite source={SOURCES.WEBULL_NASDAQ100} /> When concentration goes
          past the limits there can be a special rebalance, like the one on{' '}
          {facts.specialRebalance}.
          <Cite source={SOURCES.NASDAQ100_PRICE} />
        </p>
        <p>
          Since {facts.fastEntrySince}, a fast-entry rule has applied. A company
          that has just listed and whose value would place it among the{' '}
          {facts.fastEntryRank} largest in the index can join within{' '}
          {facts.fastEntryTradingDays} trading days; before, the wait was around
          three months.
          <Cite source={SOURCES.YAHOO_ENTRADA_RAPIDA} /> SpaceX joined this way
          on {facts.spacexEntry}, with a market value close to{' '}
          {facts.spacexValue} and a starting weight of about{' '}
          {facts.spacexStartWeight}, because the index counts only the shares
          that circulate among the public.
          <Cite source={SOURCES.FOOL_SPACEX} /> S&amp;P decided not to adopt a
          similar rule for the S&amp;P 500.
          <Cite source={SOURCES.SPDJI_MEGACAP_2026} />
        </p>
        <p>
          With a hundred companies and no financial sector, the weight is more
          concentrated. The ten largest holdings added up to {facts.topTen} on{' '}
          {facts.asOf}, {facts.topTenGap} percentage points more than those of
          the S&amp;P 500 a day earlier ({facts.sp500TopTen}).
          <Cite source={SOURCES.STOCKANALYSIS_QQQ_CARTERA} />
          <Cite source={SOURCES.SSGA_SPY} /> Between {facts.period} it also
          moved more: the{' '}
          <Term term={TERMS.DESVIACION}>standard deviation</Term> of its annual
          returns was {facts.deviation}, against {facts.sp500Deviation} for the
          S&amp;P 500. The calculation uses returns by calendar year, and the
          Nasdaq-100 series measures only price, without dividends.
          <Cite source={SOURCES.NASDAQ100_PRICE} />
          <Cite source={SOURCES.SP500_TR} />
        </p>
      </Prose>
      <IndexComparison />
    </LessonSection>
  )
}
