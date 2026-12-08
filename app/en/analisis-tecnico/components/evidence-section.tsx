import { OverfitDemo } from '@/app/en/analisis-tecnico/components/overfit-demo'
import {
  SOURCES,
  TERMS,
  TREND_INDEX_COLUMNS,
} from '@/app/en/analisis-tecnico/constants'
import { trendIndexRows } from '@/app/en/analisis-tecnico/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const EvidenceSection = () => (
  <LessonSection
    id='evidencia'
    title='What is left after counting costs and attempts'
  >
    <Prose>
      <p>
        Technical rules have been put to the test for decades. In 1992 Brock,
        Lakonishok and LeBaron examined moving average and trading range
        breakout rules on the Dow Jones Industrial Average, with daily data from
        1897 to 1986. Days with a buy signal returned more, and with less
        variation, than days with a sell signal. At the time the index could not
        be bought at low cost, the study did not take out commissions and the
        rules were chosen with hindsight.
        <Cite source={SOURCES.BROCK_1992} />
      </p>
      <p>
        In 2007 Park and Irwin gathered the modern studies on the subject: of
        95, 56 found positive results, 20 negative and 19 mixed. The profits
        showed up mostly until the early 1990s, and the authors warned that most
        of the studies had flaws: rules chosen after seeing the data, and weak
        estimates of risk and costs.
        <Cite source={SOURCES.PARK_IRWIN_2007} />
      </p>
      <p>
        The underlying problem is known as data snooping. Anyone who tests
        enough rules on the same data will find one that did well by chance.
        Bajgrowicz and Scaillet repeated the exercise with the Dow Jones from
        1897 to 2011 and corrected for the number of rules tested. An investor
        could not have identified in advance the rules that were going to work,
        and low transaction costs were enough to wipe out even the profits
        within the sample.
        <Cite source={SOURCES.BAJGROWICZ_2012} />
      </p>
      <p>
        The simulator reproduces that problem with series that hide no edge. In
        each series it looks for the best combination of averages in the first
        half and tests it in the second.
      </p>
    </Prose>
    <OverfitDemo />
    <Prose>
      <p>
        The more combinations it tests, the better the chosen one looks in the
        first half. In the second, the average stays close to zero with any
        number of combinations, because the series has nothing to find.{' '}
        <Term term={TERMS.SOBREAJUSTE}>Overfitting</Term> like this is hard to
        see from the inside: the chosen rule looks good, and the problem only
        shows up when new data arrive.
      </p>
      <p>
        In the United States, rule 4.41 of the Commodity Futures Trading
        Commission (CFTC) requires anyone who presents simulated results of a
        futures adviser or a futures fund to warn that they have limitations,
        that they do not reflect actual trading, that they are usually designed
        with the benefit of hindsight and that nothing guarantees similar
        results in an account. That is what the text in force said as of
        December 6, 2026.
        <Cite source={SOURCES.CFTC_4_41} />
      </p>
      <p>
        Even what passes academic review loses strength. McLean and Pontiff
        studied 97 predictors of stock returns published in academic journals.
        The average return of their portfolios was 26% lower outside the
        original sample and 58% lower after publication. These are theoretical
        portfolios, before costs.
        <Cite source={SOURCES.MCLEAN_PONTIFF_2016} />
      </p>
      <p>
        The case with the strongest evidence looks little like a person in front
        of a chart. Moskowitz, Ooi and Pedersen found that in 58 futures and
        forward contracts, with data from 1965 to 2009, the return over the
        previous twelve months helped anticipate the next month’s return in
        every contract they studied. Their results are before commissions.
        <Cite source={SOURCES.MOSKOWITZ_2012} /> Hurst, Ooi and Pedersen
        extended the idea to 67 markets, from 1880 to 2016, and the strategy
        gave positive results in every decade after estimating costs and
        commissions. It is a simulation made by an asset manager that sells the
        strategy.
        <Cite source={SOURCES.HURST_2017} />
      </p>
      <p>
        Those strategies trade dozens of markets at once, with fixed rules and
        positions that shrink when volatility rises. The SG Trend Index tracks
        ten of the largest trend-following funds by assets under management.
        <Cite source={SOURCES.SG_TREND_DESCRIPTION} /> Its results in recent
        years were very uneven.
      </p>
    </Prose>
    <FigureFrame
      kind='Comparison'
      title='SG Trend Index, result by period'
      caption={
        <>
          Figures taken from press reports and from asset managers, because the
          index’s own page could not be consulted.
          <Cite source={SOURCES.SG_TREND_2022} />
          <Cite source={SOURCES.SG_TREND_2025_H1} />
          <Cite source={SOURCES.SG_TREND_2025} />
          <Cite source={SOURCES.SG_TREND_2026} /> The 2023 result could not be
          confirmed and is not shown. Neither the currency of the figures nor
          whether they take out all fees could be confirmed.
        </>
      }
    >
      <CompareTable
        caption='SG Trend Index result by year, from 2022 to November 27, 2026'
        rowHeader='Period'
        columns={TREND_INDEX_COLUMNS}
        rows={trendIndexRows()}
      />
    </FigureFrame>
    <Prose>
      <p>
        After the 2022 record, the index gained less than 3% in each of 2024 and
        2025, and in the first half of 2025 it was down as much as 10.48%.
        <Cite source={SOURCES.SG_TREND_2025_H1} />
        <Cite source={SOURCES.SG_TREND_2025} /> That was the path of an index
        that spreads its bet across ten funds and dozens of markets. A rule
        applied to a single asset lacks that diversification, and its path can
        be a good deal bumpier.
      </p>
    </Prose>
    <Callout tone='cuidado' title='Trading every day almost never went well'>
      <p>
        Chague, De Losso and Giovannetti followed everyone who started day
        trading futures on Brazil’s stock market index between 2013 and 2015 and
        kept at it for at least 300 sessions: 97% lost money.
        <Cite source={SOURCES.CHAGUE_2020} /> In Taiwan, between 1992 and 2006,
        fewer than 1% of day traders earned sustained profits above the market
        after commissions.
        <Cite source={SOURCES.BARBER_2014} /> Both studies show how hard it was
        to win by trading often, once costs were paid.
      </p>
    </Callout>
    <Callout
      tone='tico'
      title='Before paying for a course or a signals service'
    >
      <p>
        On November 22, 2018, the Superintendencia General de Valores (SUGEVAL,
        Costa Rica’s securities regulator) warned that FOREX investment offers
        promising extraordinary profits fall outside its supervision, that some
        had turned out to be fraudulent and that the means of getting the money
        back lie outside the reach of Costa Rican supervisors and, often,
        outside the country.
        <Cite source={SOURCES.SUGEVAL_FOREX_2018} /> On July 6, 2021 it warned
        about education platforms that might be taking in the public’s savings
        without regulation or supervision. It advised checking on its website
        whether an entity is authorised, looking for complaints, being wary of
        high promised returns and not giving in to pressure to invest quickly.
        <Cite source={SOURCES.SUGEVAL_EDUCACION_2021} />
      </p>
      <p>
        Both warnings were still published as of December 6, 2026. A company’s
        absence from SUGEVAL’s alert list does not prove that it is authorised.
      </p>
    </Callout>
  </LessonSection>
)
