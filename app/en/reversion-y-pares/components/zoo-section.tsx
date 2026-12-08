import Link from 'next/link'

import { ClaimDrill } from '@/app/en/reversion-y-pares/components/claim-drill'
import { SOURCES, TERMS } from '@/app/en/reversion-y-pares/constants'
import { costaRicaFacts } from '@/app/en/reversion-y-pares/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const ZooSection = () => {
  const facts = costaRicaFacts()

  return (
    <LessonSection
      id='zoologico'
      title='Of hundreds of published anomalies, many fail a second test'
    >
      <Prose>
        <p>
          Researchers use the name{' '}
          <Term term={TERMS.ZOOLOGICO_DE_FACTORES}>factor zoo</Term> for the
          hundreds of factors published to explain stock returns. Harvey, Liu
          and Zhu argued that, with so many factors tested, the traditional bar
          of a t-statistic above 2 is no longer enough. The t-statistic compares
          a result with its margin of error: with a t of 2, a result like that
          would come out by chance about once in 20 times even if the factor
          were useless, and across hundreds of attempts those flukes pile up.
          They proposed requiring a new factor to have a t above 3, and
          concluded that most published findings in financial economics are
          probably false.
          <Cite source={SOURCES.HARVEY_LIU_ZHU_2014} /> The{' '}
          <Link href='/en/backtesting'>
            Testing a strategy without fooling yourself
          </Link>{' '}
          lesson explains how that chance slips into a backtest.
        </p>
        <p>
          In the 2017 working version, Hou, Xue and Zhang replicated 447
          anomalies with a method that gives less weight to tiny stocks. Almost
          two thirds were not significant at the usual 5% bar, among them more
          than nine in ten liquidity variables, and about 85% did not clear a t
          of 3. The ones that survived tended to be considerably smaller than in
          the original study.
          <Cite source={SOURCES.HOU_XUE_ZHANG_2017} />
        </p>
        <p>
          Jensen, Kelly and Pedersen reached another conclusion with a different
          statistical method: most factors did replicate, fell into 13 themes
          and worked out of sample in new data from 93 countries. In their view,
          having so many factors strengthens the evidence instead of weakening
          it. One of the authors declares consulting income from AQR, a fund
          manager.
          <Cite source={SOURCES.JENSEN_KELLY_PEDERSEN_2021} />
        </p>
        <p>
          Between the two positions lies a practical yardstick. A premium
          deserves more confidence when it appears in many markets and periods,
          has an economic explanation, has been replicated by other researchers
          and kept appearing after it was published. Even so, once published,
          premiums returned less: McLean and Pontiff, cited in the{' '}
          <Link href='/en/estrategias'>trading strategies</Link> lesson, found
          that portfolios built on 97 published predictors earned on average 58%
          less after publication, before costs.
          <Cite source={SOURCES.MCLEAN_PONTIFF_2016} /> With an institutional
          manager’s costs, size, value and momentum survived; short-term
          reversal did not.
          <Cite source={SOURCES.FRAZZINI_ISRAEL_MOSKOWITZ_2012} />
        </p>
        <h3>
          The dates that seemed to pay lose strength once the rules tested are
          counted
        </h3>
        <p>
          A <Term term={TERMS.EFECTO_CALENDARIO}>calendar effect</Term> ties
          returns to a date. Ariel found that, between 1963 and 1982, the last
          trading day before a holiday returned on average about 9 to 14 times
          what the other days returned, and that more than a third of what the
          market gained in those years was gained on the eight pre-holiday days
          of each year.
          <Cite source={SOURCES.ARIEL_1990} /> According to a summary of the
          study by McConnell and Xu, between 1926 and 2005 investors in US
          stocks on average received a risk premium only at the turn of the
          month, that is, on the last trading day of one month and the first
          three of the next, and the effect appeared in the great majority of
          the 35 countries studied.
          <Cite source={SOURCES.MCCONNELL_XU_2008} />
        </p>
        <p>
          According to a summary of Schwert’s review, several effects seem to
          have weakened or disappeared after they were published, among them the
          size effect and the weekend effect, which made Mondays return less.
          The January effect in small stocks weakened after it was documented
          and does not seem to show up in the returns of the small-stock
          portfolios that managers run.
          <Cite source={SOURCES.SCHWERT_2002} />
        </p>
        <p>
          The Halloween effect, summed up in the saying “Sell in May and go
          away”, did hold up in a test outside the original sample. According to
          a summary of the article by Bouman and Jacobsen, from January 1970 to
          August 1998 the months from November to April returned considerably
          more than those from May to October, which stayed close to zero, in
          almost all of the 37 markets studied.
          <Cite source={SOURCES.BOUMAN_JACOBSEN_2002} /> In those same markets,
          from November 1998 to April 2012, the difference averaged about 10
          percentage points. The strategy studied to collect it stayed out of
          the stock market from May to October and went in with 200% exposure,
          that is, with leverage, from November to April.
          <Cite source={SOURCES.ANDRADE_2013} />
        </p>
        <p>
          From Costa Rica, every round trip between colones and dollars has a
          cost. On {facts.counterDate}, banks bought the dollar at{' '}
          {facts.counterBuy} or less and sold it from {facts.counterSell}, a gap
          of about {facts.counterSpread}.
          <Cite source={SOURCES.NACION_TIPO_DE_CAMBIO_2026_12} /> A rule that
          leaves the stock market in May, moves the money into colones and buys
          dollars again in November would pay that gap once a year, plus
          commissions and taxes.
        </p>
        <p>
          Sullivan, Timmermann and White ran a more demanding test. With 100
          years of daily Dow Jones data, they took into account all the calendar
          rules that could have been tested, almost 9,500 in their working
          paper, and the effects that looked highly significant one by one
          stopped being so.
          <Cite source={SOURCES.SULLIVAN_TIMMERMANN_WHITE_2001} /> Classify each
          claim in the practice as solid evidence, doubtful or noise.
        </p>
      </Prose>
      <ClaimDrill />
    </LessonSection>
  )
}
