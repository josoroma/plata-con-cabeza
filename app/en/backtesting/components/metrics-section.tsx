import Link from 'next/link'

import { MetricsLab } from '@/app/en/backtesting/components/metrics-lab'
import {
  METRIC_COLUMNS,
  METRIC_ROWS,
  PERSISTENCE_SERIES,
  SOURCES,
  TERMS,
} from '@/app/en/backtesting/constants'
import { metricsFacts, persistenceView } from '@/app/en/backtesting/utils'
import { BarsChart } from '@/components/charts/bars-chart'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const MetricsSection = () => {
  const facts = metricsFacts()
  const persistence = persistenceView()

  return (
    <LessonSection
      id='metricas'
      title='The flashiest number in a test is the one that repeats least'
    >
      <Prose>
        <p>
          A <Term term={TERMS.BACKTEST}>backtest</Term> runs a rule over past
          prices and ends in a report full of numbers. The MetaTrader 5 report,
          for example, defines the profit factor, the expected payoff per trade,
          the maximum drawdown, the percentage of winning trades and the Sharpe
          ratio, among others.
          <Cite source={SOURCES.MT5_REPORT} />
        </p>
        <p>
          The <Term term={TERMS.SHARPE}>Sharpe ratio</Term> divides the average
          return above a reference, often what cash pays, by the standard
          deviation of that return. In William Sharpe’s example, an average
          annual return of {facts.excess} above the reference, with a deviation
          of {facts.deviation}, gives a ratio of {facts.ratio}. The same article
          warns that scaling it to a year assumes returns that do not depend on
          one another, and casts doubt on whether an unadjusted historical
          Sharpe ratio helps to predict.
          <Cite source={SOURCES.SHARPE_1994} />
        </p>
        <p>
          Next to the Sharpe ratio you usually find the{' '}
          <Term term={TERMS.CAGR}>compound annual growth rate</Term>,{' '}
          <Term term={TERMS.VOLATILIDAD}>volatility</Term>, the{' '}
          <Term term={TERMS.SORTINO}>Sortino ratio</Term>, the{' '}
          <Term term={TERMS.CAIDA_MAXIMA}>maximum drawdown</Term>, the{' '}
          <Term term={TERMS.FACTOR_DE_BENEFICIO}>profit factor</Term> and the{' '}
          <Term term={TERMS.ESPERANZA}>expectancy</Term> per trade, which
          already came up in the{' '}
          <Link href='/en/estrategias#esperanza'>strategies</Link> lesson. Each
          one sums up something true about the test and leaves something out.
        </p>
      </Prose>
      <FigureFrame
        kind='Comparison'
        title='What each number in a report measures and what it can hide'
        caption={
          <>
            Definitions from the MetaTrader 5 report
            <Cite source={SOURCES.MT5_REPORT} /> and from Sharpe’s article.
            <Cite source={SOURCES.SHARPE_1994} /> The compound growth rate and
            the Sortino ratio follow their usual definitions.
          </>
        }
      >
        <CompareTable
          caption='Measures in a test report: how they are calculated and what they can hide'
          rowHeader='Measure'
          columns={METRIC_COLUMNS}
          rows={METRIC_ROWS}
        />
      </FigureFrame>
      <Prose>
        <p>
          All those numbers come from a single sample of trades. The lab fixes a
          real edge per trade and draws different samples of the same rule. Try
          “Another sample” several times: the edge does not change, but the
          measured Sharpe ratio jumps from one sample to the next, and with 100
          trades it sometimes comes out negative even though the rule wins on
          average.
        </p>
      </Prose>
      <MetricsLab />
      <Prose>
        <p>
          Researchers at Quantopian measured how much those numbers repeat with
          real algorithms. They started from {facts.submitted} algorithms on
          their platform. After removing, among others, those that traded a
          single stock, those with fewer than 500 days of testing in total,
          those almost identical to another one and some extreme cases, they
          were left with {facts.kept} US stock algorithms. These were written
          between January and June 2015, tested over the years 2010 to 2015 with
          simulated costs and slippage, and each had at least six months of
          later results,{' '}
          <Term term={TERMS.FUERA_DE_MUESTRA}>out of sample</Term>.
          <Cite source={SOURCES.WIECKI_2016} />
        </p>
        <p>
          For each measure, the study compared the backtest value with the one
          the same algorithm had afterwards. The chart shows what part of the
          out-of-sample differences between algorithms could be anticipated from
          the backtest, what statistics calls R².
        </p>
      </Prose>
      <FigureFrame
        kind='Chart'
        title='What the backtest anticipated of each measure'
        caption={
          <>
            Share of the out-of-sample variation explained by the backtest value
            (R²), in {facts.kept} Quantopian algorithms.
            <Cite source={SOURCES.WIECKI_2016} />
          </>
        }
      >
        <BarsChart
          label={persistence.label}
          data={persistence.data}
          series={PERSISTENCE_SERIES}
          xKey='label'
          yFormat='percent'
        />
      </FigureFrame>
      <Prose>
        <p>
          Backtest volatility explained {facts.volatility} of the differences in
          volatility that came afterwards, and the maximum drawdown,{' '}
          {facts.drawdown}. The Sharpe ratio explained {facts.sharpe}. The
          annual return explained {facts.returns}, and in the opposite
          direction: a higher return in the backtest tended, barely, to be
          followed by a lower one. The study also added up the days of history
          simulated by all the tests each author ran while developing their
          algorithm. The higher that total, the further the later Sharpe ratio
          fell below the backtest’s, a weak but significant effect.
          <Cite source={SOURCES.WIECKI_2016} /> In that group, the backtest was
          more useful for anticipating how bumpy the road would be than for
          anticipating the profit.
        </p>
      </Prose>
    </LessonSection>
  )
}
