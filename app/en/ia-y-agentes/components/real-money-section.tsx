import { ARENA_SEASON_ONE } from '@/app/(es)/ia-y-agentes/constants'
import {
  ARENA_CHART_LABEL,
  ARENA_SERIES,
  EVIDENCE_COLUMNS,
  EVIDENCE_ROWS,
  SOURCES,
  TERMS,
} from '@/app/en/ia-y-agentes/constants'
import { BarsChart } from '@/components/charts/bars-chart'
import { SeriesLegend } from '@/components/charts/series-legend'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const RealMoneySection = () => (
  <LessonSection id='dinero-real' title='With real money, most lost'>
    <Prose>
      <p>
        One public test with real money was Alpha Arena, from the Nof1 lab. In
        the first season, from mid-October to November 3, 2025, six models
        received $10,000 each to trade cryptocurrency{' '}
        <Term term={TERMS.CONTRATO_PERPETUO}>perpetual futures</Term> on
        Hyperliquid, and each model made its own trading decisions.
        <Cite source={SOURCES.DECRYPT_ALPHA_ARENA} />
        <Cite source={SOURCES.ALPHA_ARENA_BLOG} /> Nof1 itself presented it as a
        small first step, with limited samples and a short period, and with no
        intention of crowning the best model.
        <Cite source={SOURCES.ALPHA_ARENA_BLOG} />
      </p>
      <p>
        Two accounts finished ahead and four lost between about 30% and 63%. The
        figures for each model vary with the source and the moment of the count,
        by up to almost 13 points, and the official site could not be consulted
        directly, so the chart shows two secondary counts.
        <Cite source={SOURCES.TRADERANK} />
        <Cite source={SOURCES.TRADINGAGENTSTACK} /> Three days after the start,
        on October 20, Claude Sonnet 4.5 was up more than 25%, and GPT-5, which
        according to Nof1 was cautious and hardly traded, was down about 29%.
        <Cite source={SOURCES.DECRYPT_ALPHA_ARENA} /> At the close, according to
        those two counts, Claude had lost between 29.9% and 42.0%.
        <Cite source={SOURCES.TRADERANK} />
        <Cite source={SOURCES.TRADINGAGENTSTACK} />
      </p>
    </Prose>
    <FigureFrame
      title='Alpha Arena season one: result of each account'
      caption={
        <>
          Gain or loss, in percent, of each $10,000 account at the close of the
          season. One series takes the Nof1 leaderboard as reported by
          TradeRank.ai, which is not affiliated with Nof1; the other is
          TradingAgentStack’s own count using Hyperliquid’s public data. Neither
          is the official figure.
          <Cite source={SOURCES.TRADERANK} />
          <Cite source={SOURCES.TRADINGAGENTSTACK} />
        </>
      }
    >
      <SeriesLegend series={ARENA_SERIES} />
      <BarsChart
        label={ARENA_CHART_LABEL}
        data={ARENA_SEASON_ONE}
        series={ARENA_SERIES}
        xKey='modelo'
        yFormat='signed-percent'
      />
    </FigureFrame>
    <Prose>
      <p>
        In season 1.5, from November 19 to December 3, 2025, eight models traded
        mostly perpetual futures on US stocks, with four $10,000 accounts per
        model.
        <Cite source={SOURCES.TRADINGAGENTSTACK} /> The official site, which
        could only be read in a search engine snippet, gives first place to an
        anonymous model, the “Mystery Model”: a gain of 12.11% in two weeks,
        $4,844 across its four accounts.
        <Cite source={SOURCES.ALPHA_ARENA_HOME} /> According to the press, a
        post on X later identified it as Grok 4.20.
        <Cite source={SOURCES.BRIEFS_GROK} /> An outside count shows it as the
        only one of the eight models that finished ahead. In that season, only 5
        of 32 accounts ended in positive territory, and across the two seasons
        31 of 38 accounts lost money.
        <Cite source={SOURCES.TRADINGAGENTSTACK} />
      </p>
      <p>
        Six or eight models over a few weeks, with leverage and in a single type
        of market, are not enough to know which one trades best. They did show
        that, with the same instructions, the models behaved very differently:
        some hardly traded and others traded often. And most of the accounts
        lost.
        <Cite source={SOURCES.DECRYPT_ALPHA_ARENA} />
        <Cite source={SOURCES.TRADINGAGENTSTACK} />
      </p>
      <p>
        The agent backtests that researchers publish look much better.
        TradingAgents is a system of several agents that mimic the roles in a
        trading firm. Tested separately on three stocks, from January 1 to March
        29, 2024, it made between 23.21% and 26.62% on each, with Sharpe ratios
        of 5.60 to 8.21. Its authors warn that the highest is above what one
        would expect, and the experiments section does not describe costs.
        <Cite source={SOURCES.TRADINGAGENTS} />
      </p>
      <p>
        Independent evaluations show something else. FINSABER tested published
        language-model strategies over two decades and more than 100 stocks:
        their edges deteriorated sharply, and the strategies turned out too
        cautious in rallies and too aggressive in declines.
        <Cite source={SOURCES.FINSABER} /> StockBench had 13 models trade 20
        large stocks from March 3 to June 30, 2025, with $100,000 in play money
        and no costs: they returned between −2.8% and +2.5%, against +0.4% for{' '}
        <Term term={TERMS.COMPRAR_Y_MANTENER}>buy and hold</Term>.
        <Cite source={SOURCES.STOCKBENCH} /> Over four months, a gap of one or
        two points fits within what luck and costs can erase.
      </p>
      <p>
        Among the sources reviewed, the longest record with real money belongs
        to AIEQ, an <Term term={TERMS.ETF}>ETF</Term> launched in October 2017
        that picks stocks with machine learning and text analysis. As of
        November 30, 2026, its{' '}
        <Term term={TERMS.VALOR_LIQUIDATIVO}>net asset value</Term> had returned
        8.80% a year since inception and 2.90% a year over the last five years,
        in dollars and after its 0.75% annual fee. The issuer’s page does not
        compare it with the S&amp;P 500.
        <Cite source={SOURCES.AIEQ} />
      </p>
      <p>
        As of December 7, 2026, none of the sources reviewed for this lesson
        shows an agent with a language model that beat a passive index after
        costs, over several years and after its knowledge cutoff.
      </p>
    </Prose>
    <FigureFrame
      kind='Comparison'
      title='How tough each test was'
      caption={
        <>
          Summary of the tests cited in this section. “Real money” means
          accounts or a fund with actual money; the others are simulations on
          past data.
          <Cite source={SOURCES.TRADINGAGENTS} />
          <Cite source={SOURCES.FINSABER} />
          <Cite source={SOURCES.STOCKBENCH} />
          <Cite source={SOURCES.ALPHA_ARENA_HOME} />
          <Cite source={SOURCES.TRADINGAGENTSTACK} />
          <Cite source={SOURCES.AIEQ} />
        </>
      }
    >
      <CompareTable
        caption='Tests of agents with language models and of an ETF that uses AI: period, whether real money was involved, whether costs were charged and what they showed.'
        rowHeader='Test'
        columns={EVIDENCE_COLUMNS}
        rows={EVIDENCE_ROWS}
      />
    </FigureFrame>
  </LessonSection>
)
