import Link from 'next/link'

import { CONTRARIAN_RETURNS } from '@/app/(es)/reversion-y-pares/constants'
import { ReversionLab } from '@/app/en/reversion-y-pares/components/reversion-lab'
import {
  CONTRARIAN_SERIES,
  SOURCES,
  TERMS,
} from '@/app/en/reversion-y-pares/constants'
import { reversionFacts } from '@/app/en/reversion-y-pares/utils'
import { BarsChart } from '@/components/charts/bars-chart'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const ReversionSection = () => {
  const facts = reversionFacts()

  return (
    <LessonSection
      id='reversion'
      title='The short-term bounce pays whoever provides liquidity'
    >
      <Prose>
        <p>
          In the lab of the{' '}
          <Link href='/en/estrategias'>trading strategies</Link> lesson,{' '}
          <Term term={TERMS.REVERSION_A_LA_MEDIA}>mean reversion</Term> bought a
          price that had fallen away from its average: it won in the range and
          lost when the price took on a trend. In stocks, the classic form of
          that bet is the contrarian rule: buy the stocks that fell the most in
          the previous period and sell the ones that rose the most. In Lo and
          MacKinlay’s version, each stock is weighted by how far its return
          strayed from the market average.
          <Cite source={SOURCES.KHANDANI_LO_2007} /> The regularity that this
          rule tries to collect is called{' '}
          <Term term={TERMS.REVERSION_DE_CORTO_PLAZO}>short-term reversal</Term>
          .
        </p>
        <p>
          In old data, the rule worked. Lehmann found that the stocks that rose
          or fell the most in one week reversed sharply the following week, and
          that this apparent profit held up after corrections for the jump
          between the buying and the selling price and for reasonable
          transaction costs. In his view, the most likely cause was an
          inefficiency in the market for liquidity around large price moves.
          <Cite source={SOURCES.LEHMANN_1990} /> Lo and MacKinlay showed that
          this profit does not by itself prove that investors overreact: in
          their sample, more than half of it came from large stocks moving first
          and small ones following with a lag.
          <Cite source={SOURCES.LO_MACKINLAY_1990} />
        </p>
        <p>
          Nagel showed who collects the bounce. Whoever buys when someone else
          needs to sell quickly acts as a{' '}
          <Term term={TERMS.PROVEEDOR_DE_LIQUIDEZ}>liquidity provider</Term>,
          and the profit of reversal rules behaved like the payment for that
          service. That payment could be predicted with the VIX, the index of
          the volatility the options market expects for the US stock market, and
          it shot up in the 2007–2009 crisis, when intermediaries, short of
          capital, stopped providing liquidity.
          <Cite source={SOURCES.NAGEL_2012} />
        </p>
      </Prose>
      <FigureFrame
        kind='Chart'
        title='The contrarian rule collected less and less'
        caption={
          <>
            Average daily return of Lo and MacKinlay’s contrarian rule in US
            stocks, before costs. The 2007 figure runs through August 31.
            Source: Khandani and Lo.
            <Cite source={SOURCES.KHANDANI_LO_2007} />
          </>
        }
      >
        <BarsChart
          label='Average daily return of the contrarian rule in 1995, 2000 and 2007, before costs'
          data={CONTRARIAN_RETURNS}
          series={CONTRARIAN_SERIES}
          xKey='anio'
          yFormat='percent-fine'
          size='sm'
        />
      </FigureFrame>
      <Prose>
        <p>
          In 1995, the rule returned an average of {facts.first} a day before
          costs; in 2000, {facts.middle}; and in 2007, through August 31,{' '}
          {facts.last}. Khandani and Lo warned that the 1995 figure was not
          realistic, because it left out commissions, the effect of the
          strategy’s own orders on the price and the limits on short selling.
          They attributed the decline to more competition, to changes in market
          structure and in technology, to more capital behind the same strategy
          and to lower volatility.
          <Cite source={SOURCES.KHANDANI_LO_2007} />
        </p>
        <p>
          With real costs, little is left. Frazzini, Israel and Moskowitz
          applied an institutional manager’s trading costs to several well-known
          premiums, and short-term reversal did not survive for a fund of
          reasonable size, not even with a portfolio built to spend less on
          trading.
          <Cite source={SOURCES.FRAZZINI_ISRAEL_MOSKOWITZ_2012} /> The firms
          that collect the bounce today compete on speed and on cost per trade.
          Whoever buys an “oversold” stock with a market order is usually on the
          other side: paying for the immediacy those firms charge for.
        </p>
        <p>
          The lab applies a rule of this kind to a sample series. It measures
          the distance between the price and its recent mean in standard
          deviations, a <Term term={TERMS.PUNTAJE_Z}>z-score</Term>. It buys
          when the price sits below the mean by as many standard deviations as
          the entry threshold sets, makes a{' '}
          <Term term={TERMS.VENTA_EN_CORTO}>short sale</Term> when it sits that
          many above, and closes when the price comes back near the mean. Raise
          the cost per trade until you see where the profit runs out, and then
          switch to the series that turns into a trend.
        </p>
      </Prose>
      <ReversionLab />
      <Prose>
        <p>
          With the series that returns to its mean, each trade captures a short
          move, so a fraction of a point per trade is enough to eat up a good
          part of the profit. With the series that turns into a trend, the rule
          keeps betting against a price that no longer comes back, and the
          account ends in a loss.
        </p>
        <h3>In August 2007, the liquidity providers also had to sell</h3>
        <p>
          In the week of August 6, 2007, several large quantitative funds that
          bought some stocks and sold others short had unprecedented losses.
          Khandani and Lo calculated what happened to the contrarian rule
          without leverage: it lost 1.16% on August 7, 2.83% on the 8th and
          2.86% on the 9th, 6.85% in total over three sessions, about 12 daily
          standard deviations according to the authors. On August 10 it gained
          5.92%, and the week closed at −0.43%. The authors also calculated the
          rule with <Term term={TERMS.APALANCAMIENTO}>leverage</Term> of 8 to 1.
          In their accounting, that 8 adds up what was bought and what was sold
          short, so each result is multiplied by four: the same three sessions
          would have taken a little over a quarter of the capital.
          <Cite source={SOURCES.KHANDANI_LO_2007} /> Their hypothesis was that
          one or more large portfolios of this kind were unwound quickly,
          because of margin calls or cuts in risk, and that the selling spread
          to similar portfolios.
          <Cite source={SOURCES.KHANDANI_LO_2007} />
        </p>
        <p>
          With transaction data, the same authors later found that the unwinding
          started in July and went on until the end of the year. A market-making
          strategy, the kind that earns by providing liquidity, lost heavily
          that week and gained before and after. From August 8 on, part of the
          capital that provided liquidity pulled back for a while.
          <Cite source={SOURCES.KHANDANI_LO_2008} />
        </p>
        <h3>The evidence on the RSI is thin</h3>
        <p>
          The RSI from the{' '}
          <Link href='/en/analisis-tecnico'>technical analysis</Link> lesson
          also works as a reversal rule: buy when it signals oversold and sell
          when it signals overbought. Chong, Ng and Liew tested rules with the
          MACD and the RSI on five stock indexes from OECD countries, with daily
          data from 1976 to 2002. Only two rules gave significant abnormal
          profits consistently, and only on the Milan and Toronto indexes. The
          RSI rule did not use the oversold level: it bought when the indicator
          crossed 50 upward.
          <Cite source={SOURCES.CHONG_NG_LIEW_2014} /> As of December 7, 2026,
          the research for this course found no peer-reviewed study that tests
          the classic rule, the 14-session RSI with the 70 and 30 levels, on
          recent US or ETF data, outside the original sample, with realistic
          costs and with a correction for having tested many rules.
        </p>
      </Prose>
    </LessonSection>
  )
}
