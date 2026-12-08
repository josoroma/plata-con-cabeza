import { FundFinder } from '@/app/en/etfs/components/fund-finder'
import { SOURCES, TERMS } from '@/app/en/etfs/constants'
import { factsDate, familyFacts } from '@/app/en/etfs/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const FamiliesSection = () => {
  const facts = familyFacts()
  const asOf = factsDate()

  return (
    <LessonSection id='familias' title='One index, several funds'>
      <Prose>
        <p>
          For the S&amp;P 500 alone, the table below brings together{' '}
          {facts.sp500Funds} funds from different issuers, domiciles and
          classes. Funds on the same index differ in their fee, their domicile,
          what they do with dividends and their form of{' '}
          <Term term={TERMS.REPLICA}>replication</Term>.
        </p>
        <p>
          Most index ETFs buy every stock in the index, in the same proportions.
          <Cite source={SOURCES.WIKIPEDIA_ETF} /> CSPX does that with the
          S&amp;P 500.
          <Cite source={SOURCES.JUSTETF_CSPX} /> An index with thousands of
          companies can be copied with a sample: VWRA, which tracks the FTSE
          All-World, replicates by sampling and as of {asOf} held{' '}
          {facts.vwraHoldings} positions.
          <Cite source={SOURCES.JUSTETF_VWRA} /> SPXS tracks the S&amp;P 500
          with synthetic replication: it contracts swaps with banks that pay it
          the index return, and that adds the risk that a bank does not pay.
          <Cite source={SOURCES.JUSTETF_SPXS} />
          <Cite source={SOURCES.WIKIPEDIA_ETF} />
        </p>
        <p>
          Two funds with the same exposure can hold different portfolios. VEA
          and IEFA, which cover developed markets, leave out the United States;
          IWDA, which tracks the MSCI World, includes it. VT tracks a world
          index that includes small companies. The bond funds in the table
          invest in investment-grade debt, and AGGU and VAGU hedge the
          exchange-rate risk against the dollar.
        </p>
        <p>
          Irish funds trade under several tickers, one per exchange or currency:
          CSPX and SXR8 are the same fund.
          <Cite source={SOURCES.JUSTETF_CSPX} /> The{' '}
          <Term term={TERMS.ISIN}>ISIN</Term>, on the other hand, is one per
          fund class and does not change from one exchange to another: with it,
          you can confirm what you are buying.
        </p>
      </Prose>
      <FundFinder />
      <Callout tone='idea' title='No single figure decides'>
        <p>
          To compare two funds on the same index, look at the fee, the domicile,
          the class, the tracking difference and the spread on the exchange
          where you would buy, all together. The fund with the lowest fee can
          cost more if its spread is wide or if its domicile withholds more of
          its dividends.
        </p>
      </Callout>
    </LessonSection>
  )
}
