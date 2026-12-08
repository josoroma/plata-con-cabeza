import { describe, expect, it } from 'vitest'

import {
  BREAKOUT_FIELDS,
  BREAKOUT_SERIES,
  CRASH_MONTHS,
  FUNDS,
  KEY_POINTS,
  QUIZ,
  RANKER_START,
  SECTIONS,
  SOURCES,
  TERMS,
  VOLATILITY_FIELDS,
  VOLATILITY_PHASES,
  VOLATILITY_START,
  VOLATILITY_WARMUP,
} from '@/app/(es)/tendencia-y-momentum/constants'
import type { LookbackId } from '@/app/(es)/tendencia-y-momentum/types'
import {
  breakoutBars,
  breakoutFacts,
  breakoutView,
  centuryRows,
  costaRicaFacts,
  fundColumns,
  fundFacts,
  fundRows,
  holdChange,
  liveFacts,
  liveRecordData,
  liveRecordLabel,
  pathStats,
  rankAssets,
  rankerPaths,
  rankerView,
  runBreakout,
  runVolatility,
  summarizeBreakout,
  volatilityFacts,
  volatilityReturns,
  volatilityView,
} from '@/app/(es)/tendencia-y-momentum/utils'
import { CHART_COLORS } from '@/lib/charts/constants'
import { deviation } from '@/lib/finance/utils'

const labels = (lookback: LookbackId, pick: 'bySeries' | 'byCross') =>
  rankAssets(lookback)
    .filter((asset) => asset[pick])
    .map((asset) => asset.label)

const sliderSteps = (field: { min: number; max: number; step: number }) =>
  Array.from(
    { length: Math.round((field.max - field.min) / field.step) + 1 },
    (_, index) => field.min + index * field.step,
  )

describe('momentum ranker', () => {
  it('draws twelve months for each asset from the same start', () => {
    const paths = rankerPaths()
    expect(paths).toHaveLength(6)
    for (const prices of paths) {
      expect(prices).toHaveLength(13)
      expect(prices[0]).toBe(RANKER_START)
    }
    expect(rankerPaths()).toBe(paths)
  })

  it('ranks from best to worst', () => {
    const ranked = rankAssets('12')
    expect(ranked.map((asset) => asset.rank)).toEqual([1, 2, 3, 4, 5, 6])
    ranked.slice(1).forEach((asset, index) => {
      expect(asset.change).toBeLessThan(ranked[index].change)
    })
  })

  it('leaves the series rule in cash when all six fell', () => {
    expect(rankAssets('3').every((asset) => asset.change < 0)).toBe(true)
    expect(labels('3', 'bySeries')).toEqual([])
    expect(labels('3', 'byCross')).toEqual(['D', 'E'])
  })

  it('makes the two rules agree or differ by lookback', () => {
    expect(labels('6', 'bySeries')).toEqual(['C', 'A'])
    expect(labels('6', 'byCross')).toEqual(['C', 'A'])
    expect(labels('12', 'bySeries')).toEqual(['A', 'D', 'B'])
    expect(labels('12', 'byCross')).toEqual(['A', 'D'])
  })

  it('moves the leader of six months to fourth place over twelve, as the prose says', () => {
    expect(rankAssets('12')[3].id).toBe(rankAssets('6')[0].id)
  })

  it('invests a sixth per asset for the series rule and halves for the cross rule', () => {
    const invested = (lookback: LookbackId, rule: 'serie' | 'transversal') =>
      rankerView(lookback, rule).stats.find((stat) => stat.id === 'invertido')
        ?.value
    expect(invested('12', 'serie')).toBe('50%')
    expect(invested('3', 'serie')).toBe('0%')
    expect(invested('3', 'transversal')).toBe('100%')
  })

  it('colours the bars the chosen rule buys', () => {
    const view = rankerView('12', 'serie')
    expect(view.data.map((datum) => datum.fill)).toEqual([
      CHART_COLORS.signal,
      CHART_COLORS.signal,
      CHART_COLORS.signal,
      CHART_COLORS.muted,
      CHART_COLORS.muted,
      CHART_COLORS.muted,
    ])
    expect(view.rows[2].cells).toEqual({
      cambio: '+2,7%',
      serie: 'Compra',
      transversal: 'No compra (3.º)',
    })
    expect(rankerView('3', 'serie').reading).toContain('bajaron los seis')
  })
})

describe('breakout simulator', () => {
  it('builds both series with consistent candles', () => {
    for (const series of BREAKOUT_SERIES) {
      const bars = breakoutBars(series.value)
      expect(bars).toHaveLength(380)
      expect(breakoutBars(series.value)).toBe(bars)
      for (const bar of bars) {
        expect(bar.h).toBeGreaterThanOrEqual(Math.max(bar.o, bar.c))
        expect(bar.l).toBeLessThanOrEqual(Math.min(bar.o, bar.c))
      }
    }
  })

  it('wins less than half the time on the trending series and still gains', () => {
    const { trades, summary } = runBreakout('tendencia', 20, 10)
    expect(trades).toHaveLength(8)
    expect(summary.wins).toBe(3)
    expect(summary.winRate).toBeLessThan(0.5)
    expect(summary.growth).toBeCloseTo(0.441, 3)
    expect(summary.payoff).toBeGreaterThan(5)
    expect(holdChange('tendencia')).toBeCloseTo(0.629, 3)
  })

  it('loses on the series without a trend', () => {
    const { trades, summary } = runBreakout('rango', 20, 10)
    expect(trades).toHaveLength(12)
    expect(summary.wins).toBe(2)
    expect(summary.growth).toBeCloseTo(-0.232, 3)
    expect(summary.payoff).toBeLessThan(1)
    expect(holdChange('rango')).toBeCloseTo(-0.005, 3)
  })

  it('keeps the sign of the result at every slider position', () => {
    const [entryField, exitField] = BREAKOUT_FIELDS
    for (const entry of sliderSteps(entryField))
      for (const exit of sliderSteps(exitField)) {
        const trend = runBreakout('tendencia', entry, exit).summary
        const range = runBreakout('rango', entry, exit).summary
        expect(trend.trades).toBeGreaterThan(0)
        expect(trend.growth).toBeGreaterThan(0)
        expect(trend.growth).toBeLessThan(holdChange('tendencia'))
        expect(range.trades).toBeGreaterThan(0)
        expect(range.growth).toBeLessThan(0)
      }
  })

  it('trades more, wins more often and gains less with a shorter floor, as the prose says', () => {
    const initial = runBreakout('tendencia', 20, 10).summary
    const short = runBreakout('tendencia', 20, 5).summary
    expect(short.trades).toBeGreaterThan(initial.trades)
    expect(short.winRate).toBeGreaterThan(initial.winRate)
    expect(short.growth).toBeLessThan(initial.growth)
  })

  it('reads each signal at a close and fills at the next open', () => {
    const entry = 20
    const exit = 10
    const { bars, ceiling, floor, trades } = runBreakout(
      'tendencia',
      entry,
      exit,
    )
    ceiling.forEach((value, index) => {
      if (index < entry) expect(value).toBeNull()
      else
        expect(value).toBe(
          Math.max(...bars.slice(index - entry, index).map((bar) => bar.c)),
        )
    })
    for (const trade of trades) {
      const signal = trade.entryAt - 1
      expect(bars[signal].c).toBeGreaterThan(ceiling[signal] ?? Infinity)
      expect(trade.entry).toBe(bars[trade.entryAt].o)
      if (trade.isOpen) continue
      const exitSignal = trade.exitAt - 1
      expect(bars[exitSignal].c).toBeLessThan(floor[exitSignal] ?? -Infinity)
      expect(trade.exit).toBe(bars[trade.exitAt].o)
    }
  })

  it('summarizes wins, losses and the compounded result', () => {
    const trade = (change: number) => ({
      entryAt: 0,
      exitAt: 1,
      entry: 100,
      exit: 100 * (1 + change),
      change,
      isOpen: false,
    })
    const summary = summarizeBreakout([trade(0.2), trade(-0.05), trade(-0.05)])
    expect(summary.wins).toBe(1)
    expect(summary.payoff).toBeCloseTo(4, 10)
    expect(summary.growth).toBeCloseTo(1.2 * 0.95 * 0.95 - 1, 10)
    expect(summarizeBreakout([trade(0.1)]).payoff).toBeNull()
    expect(summarizeBreakout([]).growth).toBe(0)
  })

  it('returns the same view for the same settings, so the chart is not rebuilt', () => {
    expect(breakoutView('tendencia', 20, 10)).toBe(
      breakoutView('tendencia', 20, 10),
    )
    const view = breakoutView('tendencia', 20, 10)
    expect(view.tradeData).toHaveLength(8)
    expect(view.stats.map((stat) => stat.value)).toEqual([
      '38%',
      '5,8×',
      '+44,1%',
      '+62,9%',
    ])
  })

  it('gives the prose the default results', () => {
    expect(breakoutFacts()).toMatchObject({
      trendTally: 'acertó 3 de 8 operaciones',
      trendResult: 'ganó 44,1%',
      rangeResult: 'perdió 23,2%',
    })
  })
})

describe('volatility lab', () => {
  const sessions = VOLATILITY_PHASES.reduce(
    (total, phase) => total + phase.sessions,
    0,
  )

  it('adds a warm-up so every window has history', () => {
    expect(volatilityReturns()).toHaveLength(VOLATILITY_WARMUP + sessions)
    const longest = VOLATILITY_FIELDS.find((field) => field.id === 'window')
    expect(longest?.max).toBeLessThanOrEqual(VOLATILITY_WARMUP)
  })

  it('sizes each session from the sessions before it, never above the account', () => {
    const run = runVolatility(0.15, 20)
    expect(run.weights).toHaveLength(sessions)
    expect(run.fixed).toHaveLength(sessions + 1)
    expect(run.fixed[0]).toBe(VOLATILITY_START)
    for (const weight of run.weights) {
      expect(weight).toBeGreaterThan(0)
      expect(weight).toBeLessThanOrEqual(1)
    }
    const returns = volatilityReturns()
    const measured =
      deviation(returns.slice(VOLATILITY_WARMUP - 20, VOLATILITY_WARMUP)) *
      Math.sqrt(252)
    expect(run.weights[0]).toBeCloseTo(Math.min(1, 0.15 / measured), 12)
  })

  it('cuts the fall and the volatility at the initial settings, and the result too', () => {
    const run = runVolatility(0.15, 20)
    const fixed = pathStats(run.fixed)
    const scaled = pathStats(run.scaled)
    expect(scaled.drawdown).toBeGreaterThan(fixed.drawdown)
    expect(scaled.volatility).toBeLessThan(fixed.volatility)
    expect(scaled.growth).toBeLessThan(fixed.growth)
    expect(volatilityView(0.15, 20).stats[0].value).toBe('−15,4%')
  })

  it('reacts later with a long window', () => {
    expect(volatilityFacts()).toEqual({
      target: '15%',
      window: '20',
      longWindow: '120',
      fixedDrawdown: '−30,7%',
      shortDrawdown: '−15,4%',
      longDrawdown: '−23,4%',
    })
  })

  it('measures growth, fall and volatility of a path', () => {
    const stats = pathStats([100, 110, 99, 121])
    expect(stats.growth).toBeCloseTo(0.21, 10)
    expect(stats.drawdown).toBeCloseTo(-0.1, 10)
    expect(stats.volatility).toBeGreaterThan(0)
  })
})

describe('tables and figures', () => {
  it('formats the 1880–2013 comparison', () => {
    expect(centuryRows().map((row) => row.cells)).toEqual([
      { clasica: '7,8%', mezcla: '8,5%' },
      { clasica: '10,8%', mezcla: '8,8%' },
      { clasica: '−62,3%', mezcla: '−50,2%' },
      { clasica: '0,38', mezcla: '0,54' },
    ])
  })

  it('colours live years by sign and quotes them from the same data', () => {
    expect(
      liveRecordData().every((datum) => datum.fill === CHART_COLORS.bull),
    ).toBe(true)
    expect(liveFacts()).toMatchObject({
      year2008: 'cerca de 14%',
      year2022: 'cerca de 27%',
      year2024: 'cerca de 2,6%',
      year2025: 'cerca de 2,4%',
      year2026: '11,15%',
      firstHalf2025: '10,48%',
    })
    expect(liveRecordLabel()).toContain('2022: cerca de +27%')
    expect(liveRecordLabel()).toContain('2026: +11,15%')
  })

  it('lists the ten worst months of table 2 in date order', () => {
    expect(CRASH_MONTHS).toHaveLength(10)
    expect(CRASH_MONTHS.map((month) => month.id)).toEqual(
      [...CRASH_MONTHS.map((month) => month.id)].sort(),
    )
    expect(CRASH_MONTHS.find((month) => month.id === '1938-06')?.value).toBe(
      -0.3336,
    )
  })

  it('fills one cell per fund and says what is missing', () => {
    const columns = fundColumns().map((column) => column.id)
    expect(columns).toEqual(['dbmf', 'kmlm', 'cta', 'mtum'])
    for (const row of fundRows())
      expect(Object.keys(row.cells)).toEqual(columns)
    const year = fundRows().find((row) => row.id === 'resultado')
    expect(year?.cells.dbmf).toContain('No se obtuvo')
    expect(year?.cells.kmlm).toBe('+12,15% al 30 de noviembre de 2026')
    expect(fundRows()[2].cells.dbmf).toBe(
      '$5\u00a0232 millones al 1 de diciembre de 2026',
    )
  })

  it('keeps the key point on fees in line with the fund data', () => {
    const { lowFee, highFee } = fundFacts()
    expect(KEY_POINTS[4]).toContain(`entre ${lowFee} y ${highFee}`)
    expect(FUNDS).toHaveLength(4)
  })

  it('compares KMLM and CTA on the same date, as the prose does', () => {
    const dates = FUNDS.filter((fund) => ['kmlm', 'cta'].includes(fund.id)).map(
      (fund) => fund.ytdDate,
    )
    expect(new Set(dates).size).toBe(1)
    expect(fundFacts()).toMatchObject({
      kmlmYear: '+12,15%',
      ctaYear: '−1,97%',
    })
  })

  it('works out the round trip through the bank counter', () => {
    expect(costaRicaFacts()).toMatchObject({
      buy: '₡435,50',
      sell: '₡448',
      roundTrip: '2,8%',
      threshold: '$60\u00a0000',
    })
  })
})

describe('lesson data', () => {
  it('ends with the review and has five points and five questions', () => {
    expect(SECTIONS[SECTIONS.length - 1].id).toBe('repaso')
    expect(KEY_POINTS).toHaveLength(5)
    expect(QUIZ).toHaveLength(5)
    for (const question of QUIZ) {
      expect(question.options).toHaveLength(4)
      expect(question.options.map((option) => option.id)).toContain(
        question.answer,
      )
    }
  })

  it('dates every source and uses unique ids', () => {
    const sources = Object.values(SOURCES)
    for (const source of sources) {
      expect(source.url).toMatch(/^https:\/\//)
      expect(source.published).toBeTruthy()
      expect(source.accessed).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
    const ids = sources.map((source) => source.id)
    expect(new Set(ids).size).toBe(ids.length)
    const terms = Object.values(TERMS).map((term) => term.id)
    expect(new Set(terms).size).toBe(terms.length)
  })
})
