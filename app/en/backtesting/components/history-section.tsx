import Link from 'next/link'

import { TrackRecordLab } from '@/app/en/backtesting/components/track-record-lab'
import {
  SOURCES,
  TERMS,
  TOOL_COLUMNS,
  TOOL_ROWS,
} from '@/app/en/backtesting/constants'
import { historyFacts } from '@/app/en/backtesting/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const HistorySection = () => {
  const facts = historyFacts()

  return (
    <LessonSection id='historial' title='Believing a Sharpe ratio takes years'>
      <Prose>
        <p>
          Harvey and Liu point out that the t-statistic of a strategy is its
          Sharpe ratio per period multiplied by the square root of the number of
          data points. For a result to stand out from luck, it takes a high
          Sharpe ratio or a lot of data.
          <Cite source={SOURCES.HARVEY_LIU_2015} />
        </p>
        <p>
          The same idea lies behind the{' '}
          <Term term={TERMS.HISTORIAL_MINIMO}>minimum track record length</Term>{' '}
          of Bailey and López de Prado: how much data it takes to be able to
          say, with the chosen confidence, that the true Sharpe ratio beats a
          reference one, taking into account the skewness and kurtosis of the
          returns. In their examples, an annual Sharpe ratio of {facts.sharpe}{' '}
          that you want to tell apart from one of {facts.threshold} with{' '}
          {facts.confidence} confidence needs {facts.daily} years of daily data,{' '}
          {facts.weekly} of weekly data and {facts.monthly} of monthly data if
          the returns are normal. With monthly returns shaped like a hedge fund
          index, with a skewness of {facts.hedgeSkew} and a kurtosis of{' '}
          {facts.hedgeKurtosis}, it needs {facts.hedge} years.
          <Cite source={SOURCES.BAILEY_MINTRL_2012} />
        </p>
        <p>
          By a calculation made for this course with the same formula and normal
          daily data, an annual Sharpe ratio of {facts.modest} needs about{' '}
          {facts.modestYears} years to be told apart from 0 with{' '}
          {facts.confidence} confidence, and one of {facts.good}, about{' '}
          {facts.goodYears} years. In the same article, between January 2000 and
          May 2011, only {facts.hedgeIndices} hedge fund style indices showed a
          Sharpe ratio above {facts.hedgeIndicesSharpe} with that confidence.
          <Cite source={SOURCES.BAILEY_MINTRL_2012} />
        </p>
        <p>
          The lab calculates the minimum track record needed to rule out a true
          Sharpe ratio of 0. Try a negative skewness and a high kurtosis, the
          shape of strategies that win a little very often and lose a lot now
          and then, and see how much the track record grows with monthly data.
        </p>
      </Prose>
      <TrackRecordLab />
      <Prose>
        <p>
          The last test is{' '}
          <Term term={TERMS.OPERAR_EN_PAPEL}>paper trading</Term> with the same
          code, over a number of trades fixed in advance. There you judge the
          process and not the profit: whether the orders filled the way the test
          assumed, how much slippage there was and whether the rule was followed
          to the letter. Not even the same code erases every difference.
          NautilusTrader, a platform that runs the same code in testing and
          live, warns that live trading adds differences that come from the
          market being traded, the connection, timing and data storage.
          <Cite source={SOURCES.NAUTILUS} /> At QuantConnect, the free plan does
          not include paper trading; as of December 7, 2026 it took the
          Researcher plan, at {facts.researcherMonth} a month or{' '}
          {facts.researcherYear} a year.
          <Cite source={SOURCES.QC_PRICING} /> The course{' '}
          <Link href='/en/simulador'>simulator</Link> lets you practise orders
          and keeping a trading log at no cost.
        </p>
        <p>
          The table gathers some tools for testing strategies and what to check
          in each one.
        </p>
      </Prose>
      <FigureFrame
        kind='Comparison'
        title='Tools for testing strategies, as of December 7, 2026'
        caption={
          <>
            Data from each project: QuantConnect
            <Cite source={SOURCES.QC_PRICING} /> and LEAN,
            <Cite source={SOURCES.LEAN} /> backtesting.py,
            <Cite source={SOURCES.BACKTESTING_PY} /> vectorbt
            <Cite source={SOURCES.VECTORBT} /> and VectorBT PRO,
            <Cite source={SOURCES.VECTORBT_PRO} /> Zipline-reloaded,
            <Cite source={SOURCES.ZIPLINE} /> NautilusTrader,
            <Cite source={SOURCES.NAUTILUS} /> Backtrader,
            <Cite source={SOURCES.BACKTRADER} /> TradingView
            <Cite source={SOURCES.TV_PRICING} />
            <Cite source={SOURCES.TV_STRATEGIES} /> and MetaTrader 5.
            <Cite source={SOURCES.MT5_TESTER} /> Prices in dollars. The table
            describes; it does not recommend any tool.
          </>
        }
      >
        <CompareTable
          caption='Tools for testing strategies: what they are, licence or price, latest version and what to check'
          rowHeader='Tool'
          columns={TOOL_COLUMNS}
          rows={TOOL_ROWS}
        />
      </FigureFrame>
      <Callout
        tone='cuidado'
        title='A perfect curve does not say how many were thrown away'
      >
        <p>
          Someone who uses a profit curve to sell a course, a bot or a signals
          group can pick the one that looks best, and the discarded variants do
          not appear in the ad. Bailey and his co-authors compare not reporting
          the number of attempts to a form of fraud.
          <Cite source={SOURCES.BAILEY_2014} /> Before you believe a curve, ask
          how many variants were tested, whether it includes costs and the
          companies that disappeared, whether there was an out-of-sample stretch
          nobody touched, and how many years and trades it covers. In the United
          States, rule 4.41 of the Commodity Futures Trading Commission (CFTC),
          in force as of December 6, 2026, requires anyone who shows simulated
          results of an advisor or a futures fund to warn that they do not come
          from real trades and that they are usually designed with hindsight.
          <Cite source={SOURCES.CFTC_4_41} /> With daily data, an annual Sharpe
          ratio of {facts.good} needs about {facts.goodYears} years to be told
          apart from luck, so a month of screenshots proves almost nothing. The{' '}
          <Link href='/en/estrategias#pruebas'>strategies</Link> lesson reviews
          the basic traps of a test.
        </p>
      </Callout>
    </LessonSection>
  )
}
