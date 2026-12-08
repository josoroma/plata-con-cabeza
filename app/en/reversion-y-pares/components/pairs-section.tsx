import Link from 'next/link'

import { PairsSimulator } from '@/app/en/reversion-y-pares/components/pairs-simulator'
import {
  PAIRS_METHOD_SERIES,
  PAIRS_METHODS,
  SOURCES,
  TERMS,
} from '@/app/en/reversion-y-pares/constants'
import { BarsChart } from '@/components/charts/bars-chart'
import { SeriesLegend } from '@/components/charts/series-legend'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const PairsSection = () => (
  <LessonSection
    id='pares'
    title='A pair pays as long as the relationship holds'
  >
    <Prose>
      <p>
        <Term term={TERMS.ARBITRAJE_ESTADISTICO}>Statistical arbitrage</Term>{' '}
        takes the same bet to assets that resemble one another: it buys the one
        that became cheap relative to the others and sells short the one that
        became expensive. Its simplest form is{' '}
        <Term term={TERMS.TRADING_DE_PARES}>pairs trading</Term>. In the
        distance method, the rule looks for the two stocks whose prices, put on
        the same scale, moved most alike during a formation period. When they
        later drift apart, it buys the one that ended up below, sells short the
        one that ended up above and closes when they come back together.
        <Cite source={SOURCES.GATEV_2006} />
      </p>
      <p>
        Gatev, Goetzmann and Rouwenhorst tested that rule with daily data on US
        stocks from 1962 to 2002. The pairs portfolios, which fund themselves
        because the proceeds of the short sale pay for the purchase, earned
        average excess returns of up to about 11% a year before costs, and those
        profits generally exceeded conservative estimates of the costs.
        <Cite source={SOURCES.GATEV_2006} />
      </p>
      <p>
        That two stocks have moved together does not ensure they will keep doing
        so. Correlation, which the{' '}
        <Link href='/en/portafolio'>building a portfolio</Link> lesson used to
        spread risk, measures whether two returns moved alike in the past.{' '}
        <Term term={TERMS.COINTEGRACION}>Cointegration</Term> asks for something
        more: that a fixed combination of the two prices keeps coming back to
        the same average, even though each price on its own can wander far. A
        merger, a scandal or a change of business can break that relationship
        without warning.
      </p>
      <p>
        The simulator builds two sample stocks that share the market’s move and
        drift apart a little each day. The first sessions are used to measure
        the normal size of the gap between them. After that, when the gap
        crosses the entry threshold, it buys the one below and sells short the
        one above for the same amount. Move the thresholds and then break the
        relationship.
      </p>
    </Prose>
    <PairsSimulator />
    <Prose>
      <p>
        With real data, the rule lost strength. Do and Faff extended the sample
        to June 2009 and found that profits had been declining, and that pairs
        that never came back together explained up to about 70% of that decline.
        The rule had good years in the 2000–2002 bear market and in the
        2007–2009 crisis.
        <Cite source={SOURCES.DO_FAFF_2010} /> In another study, with US stocks
        from 1963 to 2009, the same authors subtracted commissions, the effect
        of the orders on the price and the cost of borrowing the shares. The
        best-chosen pairs were left with about 0.3 percentage points a month,
        risk-adjusted, and with those costs both pairs trading and short-term
        reversal stopped being profitable in general after 2002.
        <Cite source={SOURCES.DO_FAFF_2012} />
      </p>
    </Prose>
    <FigureFrame
      kind='Chart'
      title='Three ways to choose pairs, before and after costs'
      caption={
        <>
          Average monthly excess return of each method, in US stocks from 1962
          to 2014, with costs that change over time. Approximate figures, taken
          from an abstract of the article by Rad, Low and Faff.
          <Cite source={SOURCES.RAD_LOW_FAFF_2016} />
        </>
      }
    >
      <BarsChart
        label='Average monthly excess return of the distance, cointegration and copula methods, before and after costs'
        data={PAIRS_METHODS}
        series={PAIRS_METHOD_SERIES}
        xKey='metodo'
        yFormat='percent-fine'
        size='sm'
      />
      <SeriesLegend series={PAIRS_METHOD_SERIES} />
    </FigureFrame>
    <Prose>
      <p>
        Rad, Low and Faff compared three ways of choosing the pairs: distance,
        cointegration and copulas, a statistical tool that describes how two
        returns depend on each other, separately from how each one moves. After
        costs, the first two methods were left with about a third of a
        percentage point a month, and copulas with almost nothing. Since 2009,
        the opportunities to trade with the first two have become much scarcer.
        <Cite source={SOURCES.RAD_LOW_FAFF_2016} />
      </p>
      <h3>With leverage, a broken relationship nearly sank an entire fund</h3>
      <p>
        The Long-Term Capital Management (LTCM) fund bet that price differences
        between similar securities would close. At the end of 1997 it had about
        $30 of debt for every $1 of capital, because it had returned capital to
        its investors without shrinking its positions. In August 1998, after
        Russia devalued its currency and declared a moratorium on its debt,
        those differences widened instead of closing, and LTCM lost 44% of its
        value in that month alone. On September 23, 1998, fourteen banks and
        brokerage firms put up about $3.6 billion in exchange for 90% of the
        fund, in a deal coordinated by the Federal Reserve without lending any
        money of its own.
        <Cite source={SOURCES.FED_HISTORY_LTCM} />
      </p>
      <p>
        In a small account, short selling costs more than it seems. The share
        loan is paid for while the position is open, the dividends of the stock
        sold short are paid by whoever sold it, and the owner of the shares can
        ask for them back at any time. Since each pair goes after a small
        difference, the price at which each order is filled decides a good part
        of the result.
      </p>
    </Prose>
  </LessonSection>
)
