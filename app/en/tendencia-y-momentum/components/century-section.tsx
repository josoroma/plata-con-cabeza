import Link from 'next/link'

import { CenturyTable } from '@/app/en/tendencia-y-momentum/components/century-table'
import { LiveRecordFigure } from '@/app/en/tendencia-y-momentum/components/live-record-figure'
import { SOURCES, TERMS } from '@/app/en/tendencia-y-momentum/constants'
import { liveFacts } from '@/app/en/tendencia-y-momentum/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const CenturySection = () => {
  const facts = liveFacts()

  return (
    <LessonSection
      id='un-siglo'
      title='A century in its favour in simulation, uneven years in live trading'
    >
      <Prose>
        <p>
          In the{' '}
          <Link href='/en/analisis-tecnico#evidencia'>technical analysis</Link>{' '}
          lesson you saw a summary of two studies on trend following. Their full
          figures show the appeal of the strategy and also its bad years.
        </p>
        <p>
          Moskowitz, Ooi and Pedersen tested the twelve-month rule on 58{' '}
          <Term term={TERMS.CONTRATO_DE_FUTUROS}>futures</Term> and forward
          contracts on equity indexes, currencies, commodities and government
          bonds, with data from 1965 to 2009. In all 58, the return over the
          previous twelve months helped anticipate the return of the next month;
          the effect lasted about a year and then partly reversed. From 1985 to
          2009, the portfolio that combined all the markets had a{' '}
          <Term term={TERMS.RAZON_DE_SHARPE}>Sharpe ratio</Term> above 1, about
          2.5 times that of the stock market.
          <Cite source={SOURCES.MOSKOWITZ_2012_PDF} /> At the request of one of
          the journal’s reviewers, the authors also tested it with data from
          1966 to 1985, and the Sharpe ratio was 1.1.
          <Cite source={SOURCES.MOSKOWITZ_2012_PDF} />
        </p>
        <p>
          Hurst, Ooi and Pedersen, of the asset manager AQR, took the idea to 67
          markets (29 commodities, 11 equity indexes, 15 bond markets and 12
          currency pairs) with data from 1880 to 2016, combining 1-, 3- and
          12-month signals. The average return was positive in every decade and
          in every market, and the roughly ten decades before 1985 serve as an{' '}
          <Term term={TERMS.FUERA_DE_MUESTRA}>out-of-sample</Term> test of the
          2012 study. The strategy made money in 8 of the 10 worst drawdowns of
          a 60/40 portfolio (60% in stocks and 40% in bonds), although the
          authors warn that it can fail in very fast crashes, such as the one in
          1987, because it does not manage to take positions in time.
          <Cite source={SOURCES.HURST_2017_PDF} />
        </p>
        <p>
          The 2014 version of the same work, with data from 1880 to 2013, breaks
          the result down. After estimated transaction costs, the simulated
          strategy returned 14.9% a year before fees and 11.2% after charging 2%
          a year plus 20% of the gains, with a volatility of 9.7%. Its{' '}
          <Term term={TERMS.CORRELACION}>correlation</Term> with the S&amp;P 500
          was 0.00, and with 10-year Treasury bonds, −0.04.
          <Cite source={SOURCES.AQR_CENTURY_2014} /> The costs are an estimate:
          the document assumes they were six times higher before 1993 than
          between 2003 and 2013, leaves out the cost of rolling contracts over
          when they expire and warns that the figures are highly uncertain.
          <Cite source={SOURCES.AQR_CENTURY_2014} />
        </p>
        <p>
          The average hides very different decades. After fees, the weakest was
          1910 to 1919, with 5.7% a year, and the best, 1970 to 1979, with
          21.3%. From 2000 to 2013 it returned 7.9% a year.
          <Cite source={SOURCES.AQR_CENTURY_2014} /> The ten largest drawdowns
          in the simulation were between 13.5% and 26.3%. The{' '}
          <Term term={TERMS.CAIDA_MAXIMA}>maximum drawdown</Term>, of 26.3%,
          began in August 1947, bottomed out in December 1948 and recovered in
          May 1951: 45 months from the peak until it was reached again. The
          second, of 25.3%, took 75 months.
          <Cite source={SOURCES.AQR_CENTURY_2014} />
        </p>
        <p>
          The same document simulated a US 60/40 portfolio that moved a fifth of
          its money into the trend strategy.
        </p>
      </Prose>
      <CenturyTable />
      <Prose>
        <p>
          The mix returned a little more, with less volatility and a smaller
          maximum drawdown. The authors redid the calculation assuming the
          strategy’s Sharpe ratio fell by half, to 0.4: even then, the return
          held up, volatility fell from 11% to 9% and the maximum drawdown, from
          62% to 51%.
          <Cite source={SOURCES.AQR_CENTURY_2014} /> All of this is simulation:
          today’s rules applied to past prices, with estimated costs, carried
          out by an asset manager that sells the strategy.
        </p>
        <p>
          With real money, the years were very uneven. In 2008, the Barclay CTA
          Index, an index of{' '}
          <Term term={TERMS.FUTUROS_ADMINISTRADOS}>managed futures</Term> funds,
          gained {facts.year2008}, according to a press report.
          <Cite source={SOURCES.BARCLAY_CTA_2008} /> The simulated strategy of
          Moskowitz, Ooi and Pedersen shows the path of those months: its trend
          positions lost money in the third quarter of 2008, gained a lot from
          October to December and lost heavily from March to May 2009, when the
          crisis ended and prices turned around.
          <Cite source={SOURCES.MOSKOWITZ_2012_PDF} />
        </p>
        <p>
          The SG Trend Index follows ten of the largest trend-following funds by
          assets under management.
          <Cite source={SOURCES.SG_TREND_DESCRIPTION} /> It gained{' '}
          {facts.year2022} in 2022, its best year since it was created,
          according to specialist press.
          <Cite source={SOURCES.FULLFX_2022} /> The 2023 result could not be
          confirmed. In 2024 it gained {facts.year2024}.
          <Cite source={SOURCES.SG_TREND_2025_H1} /> As of{' '}
          {facts.firstHalf2025Date} it was down {facts.firstHalf2025} for the
          year, and it closed 2025 with a gain of {facts.year2025}.
          <Cite source={SOURCES.SG_TREND_2025_H1} />
          <Cite source={SOURCES.SG_TREND_2025} /> In 2026, as of{' '}
          {facts.date2026}, it was up {facts.year2026}, after losing{' '}
          {facts.november2026} so far in November. That is a provisional
          estimate from Société Générale.
          <Cite source={SOURCES.SG_TREND_2026} />
        </p>
      </Prose>
      <LiveRecordFigure />
      <Callout title='A simulation and a live record answer different questions'>
        <p>
          A simulation applies today’s rules to old prices, with costs that
          someone estimated, and shows whether the idea made sense across many
          markets and decades. An index such as the SG Trend Index follows funds
          that traded with clients’ money and shows what their investors lived
          through: a very good 2022 and, after that, years with small gains,
          such as 2024 and 2025, with a fall of more than 10% in the first half
          of 2025. When you see a long-term figure, first ask which of the two
          kinds it is and who calculated it.
        </p>
      </Callout>
    </LessonSection>
  )
}
