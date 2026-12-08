import { DataDrill } from '@/app/en/backtesting/components/data-drill'
import {
  DATA_COLUMNS,
  DATA_ROWS,
  SOURCES,
  TERMS,
} from '@/app/en/backtesting/constants'
import { dataFacts } from '@/app/en/backtesting/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const DataSection = () => {
  const facts = dataFacts()

  return (
    <LessonSection id='datos' title='The data can lie before the first order'>
      <Prose>
        <p>
          Six data and simulation problems keep turning up in tests: lists that
          only bring the survivors, adjusted prices used as if they were the
          ones quoted, figures corrected after publication, indicators that look
          better in history than live, orders that fill more easily than in the
          market, and misaligned clocks.
        </p>
        <h3>Today’s lists leave out the ones that disappeared</h3>
        <p>
          A sample that only includes what made it to today has{' '}
          <Term term={TERMS.SUPERVIVENCIA}>survivorship bias</Term>. In mutual
          funds, that bias has been measured. Elton, Gruber and Blake followed
          all the funds that existed at the end of 1976. They found that funds
          disappeared mostly because of poor results, and that the risk-adjusted
          return of the survivors beat that of the full sample by about{' '}
          {facts.egbGap} percentage points a year.
          <Cite source={SOURCES.EGB_1995} /> Carhart, Carpenter, Lynch and Musto
          reviewed all diversified US stock funds between {facts.cclmFrom} and{' '}
          {facts.cclmTo}. The bias grew with the length of the sample:{' '}
          {facts.cclmOne} a year in one-year samples, {facts.cclmFive} in
          five-year samples and about {facts.cclmLong} in samples longer than 15
          years. The funds that disappeared returned about {facts.cclmGap}{' '}
          points a year less than the ones that carried on.
          <Cite source={SOURCES.CCLM_2002} />
        </p>
        <p>
          The same happens with stocks. Shumway found that the CRSP price
          database lacked the correct exit return for most of the stocks that
          left the exchange for bad reasons since {facts.shumwayFrom}, and that
          those missing returns were large.
          <Cite source={SOURCES.SHUMWAY_1997} /> You can expect a rule that buys
          small, beaten-down or very volatile stocks to run into those exits
          more often.
        </p>
        <p>
          Not every price source keeps the companies that stopped trading. The
          code of yfinance, a Python library that downloads prices from Yahoo,
          treats a symbol whose time zone it cannot read as “probably delisted”,
          a sign that those downloads are not designed for companies that no
          longer trade.
          <Cite source={SOURCES.YFINANCE_CODE} /> Massive, formerly called
          Polygon.io,
          <Cite source={SOURCES.MASSIVE_RENAME} /> keeps delisted symbols marked
          as inactive and warns that the same symbol can pass to another
          company.
          <Cite source={SOURCES.MASSIVE_DELISTED} /> Norgate Data includes
          delisted companies and past index members in its Platinum and Diamond
          packages, but not in the cheaper ones.
          <Cite source={SOURCES.NORGATE} />
        </p>
      </Prose>
      <FigureFrame
        kind='Comparison'
        title='Price sources and what they keep of companies that no longer trade'
        caption={
          <>
            Data as of December 7, 2026, from yfinance,
            <Cite source={SOURCES.YFINANCE} />
            <Cite source={SOURCES.YFINANCE_CODE} /> Alpha Vantage,
            <Cite source={SOURCES.ALPHA_VANTAGE_PLANS} />
            <Cite source={SOURCES.ALPHA_VANTAGE_DOCS} /> Tiingo,
            <Cite source={SOURCES.TIINGO} /> Massive,
            <Cite source={SOURCES.MASSIVE_PRICING} />
            <Cite source={SOURCES.MASSIVE_DELISTED} /> Norgate Data
            <Cite source={SOURCES.NORGATE} /> and Kenneth French’s data library.
            <Cite source={SOURCES.FRENCH} /> Prices in dollars. The table
            compares terms; it does not recommend any provider.
          </>
        }
      >
        <CompareTable
          caption='Price data sources: price, delisted companies and terms'
          rowHeader='Source'
          columns={DATA_COLUMNS}
          rows={DATA_ROWS}
        />
      </FigureFrame>
      <Prose>
        <h3>An adjusted price is not the price that was quoted</h3>
        <p>
          When a company splits its shares or pays a dividend, the{' '}
          <Term term={TERMS.PRECIO_AJUSTADO}>adjusted price</Term> (adjusted
          close) corrects the whole history backwards. Yahoo follows the CRSP
          method: in a {facts.splitRatio}-for-1 split it multiplies earlier
          prices by {facts.splitFactor}, and for a dividend it multiplies them
          by 1 minus the fraction of the previous close paid out as the
          dividend. A dividend of {facts.dividend} on a close of {facts.close}{' '}
          gives a factor of {facts.dividendFactor}.
          <Cite source={SOURCES.YAHOO_ADJUSTED} /> The adjusted series measures{' '}
          <Term term={TERMS.RENDIMIENTO_TOTAL}>total return</Term> well, but its
          old prices are not the ones the market saw.
        </p>
        <p>
          That is why returns are calculated with the adjusted series, and
          conditions in dollars (a stop at $40, a buy limit, a filter for stocks
          above $5) with the prices that existed on that day. On top of that,
          the adjusted series changes with every new dividend, so a test that
          does not keep its own copy of the data cannot be repeated.
        </p>
        <h3>Corrected figures are not the ones known on that day</h3>
        <p>
          Many figures are corrected after they are published. ALFRED, from the
          Federal Reserve Bank of St. Louis, keeps every version of economic
          data as it was available on each date.
          <Cite source={SOURCES.ALFRED} /> Accounting data change too.
          Compustat, a database of company financial statements, recasts its
          historical files into a standard format from time to time. Lyle, Siano
          and Yohn showed that those changes move figures such as sales and
          earnings, that the results of well-known strategies depend on when the
          data were downloaded, and that repeating an old study exactly is
          almost impossible.
          <Cite source={SOURCES.LYLE_2024} />
        </p>
        <p>
          The way out is{' '}
          <Term term={TERMS.DATOS_DE_CADA_FECHA}>point-in-time data</Term>,
          stored as they were known at the time. A test that decides with the
          corrected figure has{' '}
          <Term term={TERMS.ANTICIPACION}>look-ahead bias</Term>: it uses a
          figure that did not exist yet on that day.
        </p>
        <h3>History on a chart looks better than it did live</h3>
        <p>
          TradingView uses the word{' '}
          <Term term={TERMS.REPINTADO}>repainting</Term> for the difference
          between what an indicator calculates over history and what it
          calculated in real time, and estimates that more than {facts.repaint}{' '}
          of existing indicators repaint in some way. Among the causes it lists
          the values of a candle that has not closed yet, indicators that draw
          backwards and data revisions by the provider.
          <Cite source={SOURCES.TV_REPAINT} />
        </p>
        <p>
          Testers make assumptions too. According to its manual, the TradingView
          tester acts on each historical candle once it has closed, fills new
          orders at the next open and assumes a price path inside each candle.
          The same manual warns that strategies on charts such as Heikin Ashi or
          Renko usually give unrealistic results.
          <Cite source={SOURCES.TV_STRATEGIES} /> MetaTrader 5 offers five
          simulation modes, from every tick with the broker’s real data down to
          opening prices only, and in its random mode it can simulate execution
          delays of up to 18 seconds.
          <Cite source={SOURCES.MT5_TESTER} />
        </p>
        <p>
          Each case in the practice exercise describes an invented test with one
          main problem in its data or in the way it fills orders.
        </p>
      </Prose>
      <DataDrill />
      <Callout tone='tico' title='A single test can mix three clocks'>
        <p>
          Costa Rica uses UTC−6 all year, with no daylight saving time.
          <Cite source={SOURCES.TIME_COSTA_RICA} /> New York was on daylight
          saving time, one hour ahead, from March 8 to November 1, 2026.
          <Cite source={SOURCES.TIME_NEW_YORK} /> The main session of the New
          York Stock Exchange runs from 9:30 a.m. to 4:00 p.m. New York time,
          <Cite source={SOURCES.NYSE_HOURS} /> so in Costa Rica it opened at
          7:30 a.m. and closed at 2:00 p.m. while that schedule applied, and it
          opens at 8:30 a.m. and closes at 3:00 p.m. the rest of the year.
          Binance dates each candle by its opening time and, unless it is asked
          for another time zone, uses UTC,
          <Cite source={SOURCES.BINANCE_KLINES} /> so the daily candle labelled
          Monday opens on Sunday at 6:00 p.m. in Costa Rica. A test that mixes
          New York stocks with bitcoin has to align those clocks, and one that
          converts results into colones needs the{' '}
          <Term term={TERMS.TIPO_DE_CAMBIO}>exchange rate</Term> of each date,
          not today’s.
        </p>
      </Callout>
    </LessonSection>
  )
}
