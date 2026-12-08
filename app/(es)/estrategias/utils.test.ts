import { describe, expect, it } from 'vitest'

import {
  ANATOMY_MEAN,
  ANATOMY_MIN_PULLBACK,
  ANATOMY_PARTS,
  ANATOMY_TAPE,
  BACKTEST_CASES,
  EMPTY_PLAN,
  EQUITY_START,
  EVIDENCE_ROWS,
  EXPECTANCY_FIELDS,
  FREQUENCY_FIELDS,
  KEY_POINTS,
  ORDER_FIELDS,
  ORDER_HISTORY,
  ORDER_TAPES,
  PATHS_DRAWN,
  PLAN_FIELDS,
  PLAN_MAX_LENGTH,
  PLAN_MISSING,
  QUIZ,
  READER_BAR_LABEL,
  REGIME_TAPES,
  REVERSION_STOP,
  SECTIONS,
  STRATEGY_READINGS,
  STYLE_FREQUENCIES,
  TRAPS,
} from '@/app/(es)/estrategias/constants'
import type {
  OrderValues,
  RegimeId,
  StrategyId,
} from '@/app/(es)/estrategias/types'
import {
  anatomyFacts,
  anatomyRows,
  anatomyScenario,
  anatomyTrade,
  breakevenRate,
  buildTape,
  evidenceFacts,
  expectancyFacts,
  expectancyPerTrade,
  expectancyReading,
  expectancyResult,
  frequencyBars,
  frequencyCost,
  frequencyReading,
  luckChance,
  normalizePlan,
  orderView,
  planProgress,
  planRows,
  runStrategy,
  scoreAnswer,
  simulateOrder,
  strategyFacts,
  strategyView,
  styleFacts,
  testingFacts,
  trapFeedback,
  trapOptions,
  trapRound,
  updatePlan,
} from '@/app/(es)/estrategias/utils'
import { initialValues } from '@/lib/controls/utils'
import { sma } from '@/lib/market/indicators'

const FREQUENCY = initialValues(FREQUENCY_FIELDS)
const EXPECTANCY = initialValues(EXPECTANCY_FIELDS)
const ORDERS: OrderValues = initialValues(ORDER_FIELDS)
const STRATEGY_IDS: StrategyId[] = ['tendencia', 'ruptura', 'reversion']
const REGIME_IDS: RegimeId[] = ['tendencia', 'rango', 'volatil']

/** Every string inside a value, however deeply nested. */
const stringsOf = (value: unknown): string[] => {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(stringsOf)
  if (typeof value === 'object' && value !== null)
    return Object.values(value).flatMap(stringsOf)
  return []
}

describe('frequencyCost', () => {
  it('adds two commissions and the spread, then scales to a year', () => {
    // $2 500 position: 2 × $1 + $2 500 × 0,05% = $3,25 a trade; 240 trades.
    const cost = frequencyCost(FREQUENCY)
    expect(cost.positionSize).toBe(2_500)
    expect(cost.perTrade).toBeCloseTo(3.25, 10)
    expect(cost.perTradeShare).toBeCloseTo(0.0013, 10)
    expect(cost.tradesPerYear).toBe(240)
    expect(cost.perYear).toBeCloseTo(780, 8)
    expect(cost.hurdle).toBeCloseTo(0.156, 10)
  })

  it('costs nothing without commission or spread', () => {
    const free = { ...FREQUENCY, commission: 0, spread: 0 }
    expect(frequencyCost(free).perYear).toBe(0)
    expect(frequencyCost(free).hurdle).toBe(0)
    expect(frequencyReading(free)).toContain('no cuesta nada')
  })

  it('grows with the style frequency and ends with the reader bar', () => {
    const bars = frequencyBars(FREQUENCY)
    expect(bars).toHaveLength(STYLE_FREQUENCIES.length + 1)
    const hurdles = bars.slice(0, -1).map((bar) => Number(bar.hurdle))
    expect([...hurdles].sort((a, b) => a - b)).toEqual(hurdles)
    expect(bars[bars.length - 1].estilo).toBe(READER_BAR_LABEL)
    expect(bars[bars.length - 1].hurdle).toBeCloseTo(0.156, 10)
  })
})

describe('anatomyTrade', () => {
  const bars = buildTape(ANATOMY_TAPE)
  const trade = anatomyTrade()

  it('finds the setup and the trigger the written rules describe', () => {
    const mean = sma(
      bars.map((bar) => bar.c),
      ANATOMY_MEAN,
    )
    expect(trade.peakAt).toBe(19)
    expect(trade.lowAt).toBe(25)
    expect(trade.triggerAt).toBe(26)
    expect(trade.entryAt).toBe(trade.triggerAt + 1)
    expect(bars[trade.peakAt].c).toBeGreaterThan(mean[trade.peakAt] ?? 0)
    expect(trade.triggerAt - 1 - trade.peakAt).toBeGreaterThanOrEqual(
      ANATOMY_MIN_PULLBACK,
    )
    expect(bars[trade.triggerAt].c).toBeGreaterThan(bars[trade.triggerAt - 1].h)
    expect(trade.entry).toBe(bars[trade.entryAt].o)
  })

  it('ends at the stop for a loss of one R, before the target is touched', () => {
    expect(trade.exitAt).toBe(33)
    expect(trade.result).toBeCloseTo(-1, 10)
    const highs = bars
      .slice(trade.entryAt, trade.exitAt + 1)
      .map((bar) => bar.h)
    expect(Math.max(...highs)).toBeLessThan(trade.target)
    expect(trade.shares).toBe(43)
  })

  it('quotes the same trade in the table, the chart and the prose', () => {
    expect(anatomyRows().map((row) => row.id)).toEqual(
      ANATOMY_PARTS.map((part) => part.id),
    )
    expect(anatomyScenario().markers?.map((marker) => marker.at)).toEqual([
      trade.peakAt,
      trade.triggerAt,
      trade.exitAt,
    ])
    expect(anatomyFacts()).toMatchObject({
      result: '−1,0R',
      loss: '$49',
      target: '+2R',
      exitSession: '34',
    })
  })
})

describe('strategy versus market', () => {
  const summary = (strategy: StrategyId, regime: RegimeId) =>
    runStrategy(strategy, regime).summary

  it('acts on the open after the signal, never on the signal bar', () => {
    for (const strategy of STRATEGY_IDS)
      for (const regime of REGIME_IDS) {
        const run = runStrategy(strategy, regime)
        for (const trade of run.trades) {
          expect(run.signals.enter[trade.entryAt - 1]).toBe(true)
          expect(trade.entry).toBe(run.bars[trade.entryAt].o)
        }
      }
  })

  it('backs every count in the trend-following readings', () => {
    const inTrend = runStrategy('tendencia', 'tendencia')
    expect(inTrend.summary.trades).toBe(1)
    const [only] = inTrend.trades
    const closes = inTrend.bars
      .slice(only.entryAt, only.exitAt + 1)
      .map((bar) => bar.c)
    expect(only.change).toBeGreaterThan(0)
    expect(only.exit).toBeLessThan(Math.max(...closes))
    expect(summary('tendencia', 'rango')).toMatchObject({ trades: 5, wins: 0 })
    expect(summary('tendencia', 'volatil')).toMatchObject({
      trades: 3,
      wins: 1,
    })
    expect(summary('tendencia', 'volatil').total).toBeLessThan(0)
  })

  it('backs every count in the breakout readings', () => {
    const inTrend = runStrategy('ruptura', 'tendencia').trades
    expect(inTrend.map((trade) => trade.change > 0)).toEqual([
      true,
      true,
      true,
      false,
    ])
    expect(summary('ruptura', 'rango')).toMatchObject({ trades: 4, wins: 0 })
    const volatile = STRATEGY_IDS.map((id) => summary(id, 'volatil').total)
    expect(Math.max(...volatile)).toBe(summary('ruptura', 'volatil').total)
    expect(summary('ruptura', 'volatil').total).toBeGreaterThan(0)
    expect(summary('ruptura', 'volatil').total).toBeLessThan(0.05)
  })

  it('backs every count in the mean-reversion readings', () => {
    const trendBars = buildTape(REGIME_TAPES.tendencia)
    const closes = trendBars.map((bar) => bar.c)
    const peakAt = closes.indexOf(Math.max(...closes))
    const inTrend = runStrategy('reversion', 'tendencia')
    expect(inTrend.summary).toMatchObject({ trades: 3, wins: 0 })
    expect(inTrend.trades[0].entryAt).toBeGreaterThan(peakAt)
    expect(summary('reversion', 'rango')).toMatchObject({ trades: 4, wins: 4 })

    const volatile = runStrategy('reversion', 'volatil')
    expect(volatile.summary).toMatchObject({ trades: 5, wins: 2 })
    const losers = volatile.trades.filter((trade) => trade.change < 0)
    expect(losers).toHaveLength(3)
    for (const trade of losers)
      expect(volatile.bars[trade.exitAt - 1].c).toBeLessThanOrEqual(
        trade.entry * (1 - REVERSION_STOP),
      )
    const lost = losers.reduce((sum, trade) => sum - trade.change, 0)
    const won = volatile.trades
      .filter((trade) => trade.change > 0)
      .reduce((sum, trade) => sum + trade.change, 0)
    expect(lost).toBeGreaterThan(won)
  })

  it('pairs each view with its reading and notes an open trade', () => {
    for (const strategy of STRATEGY_IDS)
      for (const regime of REGIME_IDS)
        expect(strategyView(strategy, regime).reading).toContain(
          STRATEGY_READINGS[strategy][regime],
        )
    expect(strategyView('reversion', 'volatil').reading).toContain(
      'sigue abierta',
    )
    expect(strategyFacts()).toEqual({
      trendInRange: 'ninguna de las 5 operaciones cerró con ganancia',
      reversionInRange: 'las 4 operaciones cerraron con ganancia',
      reversionInTrend: 'ninguna de las 3 operaciones cerró con ganancia',
    })
  })
})

describe('simulateOrder', () => {
  const all = ORDER_TAPES.entrada
  const fullRun = buildTape(all).length - ORDER_HISTORY

  it('fills a market order at the next open plus half the spread', () => {
    const outcome = simulateOrder('mercado', ORDERS, 1)
    expect(outcome.wanted).toBeCloseTo(100, 10)
    expect(outcome.entry?.at).toBe(ORDER_HISTORY)
    expect(outcome.entry?.price).toBeCloseTo(100.15, 10)
  })

  it('waits until the price comes down to the limit', () => {
    expect(simulateOrder('limite', ORDERS, 1).entry).toBeNull()
    const outcome = simulateOrder('limite', ORDERS, 2)
    expect(outcome.entry?.at).toBe(ORDER_HISTORY + 1)
    expect(outcome.entry?.price).toBeCloseTo(99, 10)
  })

  it('buys a stop above its level when the session opens past it', () => {
    expect(simulateOrder('stop', ORDERS, 4).entry).toBeNull()
    const outcome = simulateOrder('stop', ORDERS, 5)
    expect(outcome.triggeredAt).toBe(14)
    expect(outcome.entry?.price).toBeCloseTo(102.45, 10)
    expect(orderView('stop', ORDERS, 5).reading).toContain('hueco')
  })

  it('leaves a stop-limit unfilled when the gap jumps over its limit', () => {
    const outcome = simulateOrder('stop-limite', ORDERS, fullRun)
    expect(outcome.triggeredAt).toBe(14)
    expect(outcome.entry).toBeNull()
  })

  it('sells a bracket below its stop after an overnight gap', () => {
    const outcome = simulateOrder('bracket', ORDERS, fullRun)
    expect(outcome.entry?.price).toBeCloseTo(100.15, 10)
    expect(outcome.exit).toMatchObject({ at: 17, reason: 'stop', isGap: true })
    expect(outcome.exit?.price).toBeCloseTo(96.35, 10)
    expect(orderView('bracket', ORDERS, fullRun).reading).toContain('−1,8R')
  })

  it('counts the sessions left to reveal and clamps the step', () => {
    const view = orderView('mercado', ORDERS, 999)
    expect(view.total).toBe(fullRun)
    expect(view.progress).toBe(`${fullRun} de ${fullRun} sesiones`)
    expect(view.scenario.bars).toHaveLength(ORDER_HISTORY + fullRun)
    expect(orderView('mercado', ORDERS, 0).scenario.bars).toHaveLength(
      ORDER_HISTORY,
    )
  })
})

describe('expectancy', () => {
  it('matches the worked example: +0,10R and 36,7% to break even', () => {
    expect(expectancyPerTrade(EXPECTANCY)).toBeCloseTo(0.1, 10)
    expect(breakevenRate(2, 1, 0.1)).toBeCloseTo(0.3667, 4)
    expect(breakevenRate(2, 1, 0)).toBeCloseTo(1 / 3, 10)
  })

  it('is zero at the break-even win rate', () => {
    const winRate = breakevenRate(EXPECTANCY.avgWin, EXPECTANCY.avgLoss, 0.1)
    expect(expectancyPerTrade({ ...EXPECTANCY, winRate })).toBeCloseTo(0, 10)
  })

  it('draws the same seeded paths on every call', () => {
    const first = expectancyResult(EXPECTANCY)
    expect(expectancyResult(EXPECTANCY)).toEqual(first)
    expect(first.data).toHaveLength(EXPECTANCY.trades + 1)
    expect(first.series).toHaveLength(PATHS_DRAWN)
    for (const series of first.series)
      expect(first.data[0][series.key]).toBe(EQUITY_START)
    expect(first.belowShare).toBeGreaterThan(0)
    expect(first.belowShare).toBeLessThan(0.5)
  })

  it('sinks most accounts when the expectancy is negative', () => {
    const losing = { ...EXPECTANCY, winRate: 0.3 }
    const result = expectancyResult(losing)
    expect(result.net).toBeLessThan(0)
    expect(result.median).toBeLessThan(EQUITY_START)
    expect(expectancyReading(losing, result)).toContain('esperanza negativa')
  })

  it('quotes the spread example from the same formula', () => {
    expect(expectancyFacts()).toMatchObject({
      gross: '+0,20R',
      noSpread: '50%',
      near: { distance: '5', rate: '56,0%' },
      far: { distance: '50', rate: '50,6%' },
    })
  })
})

describe('backtest drill', () => {
  it('uses every trap and cycles through the cases', () => {
    const traps = new Set(BACKTEST_CASES.map((item) => item.trap))
    expect([...traps].sort()).toEqual(TRAPS.map((trap) => trap.id).sort())
    expect(trapRound(BACKTEST_CASES.length + 1)).toBe(trapRound(1))
  })

  it('marks the right trap and the wrong pick once answered', () => {
    const round = trapRound(1)
    const idle = trapOptions(round, null, () => undefined)
    expect(idle.every((option) => option.state === 'idle')).toBe(true)
    expect(idle.some((option) => option.isDisabled)).toBe(false)

    const wrong = TRAPS.find((trap) => trap.id !== round.trap)?.id ?? 'muestra'
    const answered = trapOptions(round, wrong, () => undefined)
    const stateOf = (id: string) =>
      answered.find((option) => option.id === id)?.state
    expect(stateOf(round.trap)).toBe('correct')
    expect(stateOf(wrong)).toBe('wrong')
    expect(answered.every((option) => option.isDisabled)).toBe(true)
    expect(trapFeedback(round, wrong)).toContain(round.explanation)
  })

  it('keeps score and resets the streak on a miss', () => {
    const twice = scoreAnswer(
      scoreAnswer({ right: 0, total: 0, streak: 0 }, true),
      true,
    )
    expect(twice).toEqual({ right: 2, total: 2, streak: 2 })
    expect(scoreAnswer(twice, false)).toEqual({
      right: 2,
      total: 3,
      streak: 0,
    })
  })

  it('puts a lucky run of 7 wins in 10 at about one chance in six', () => {
    expect(luckChance(10, 7, 0.5)).toBeCloseTo(176 / 1024, 12)
    expect(luckChance(10, 0, 0.5)).toBeCloseTo(1, 12)
    expect(testingFacts().luckChance).toBe('17%')
  })
})

describe('trading plan', () => {
  it('turns whatever storage held into seven bounded answers', () => {
    expect(normalizePlan(null)).toEqual(EMPTY_PLAN)
    expect(normalizePlan('plan')).toEqual(EMPTY_PLAN)
    expect(normalizePlan(['mercado'])).toEqual(EMPTY_PLAN)
    const repaired = normalizePlan({
      mercado: 5,
      setup: 'x'.repeat(PLAN_MAX_LENGTH + 50),
      stop: 'Bajo el mínimo',
      extra: 'se descarta',
    })
    expect(Object.keys(repaired).sort()).toEqual(
      PLAN_FIELDS.map((field) => field.id).sort(),
    )
    expect(repaired.mercado).toBe('')
    expect(repaired.setup).toHaveLength(PLAN_MAX_LENGTH)
    expect(repaired.stop).toBe('Bajo el mínimo')
  })

  it('shows what is missing and counts what is written', () => {
    const plan = updatePlan(
      updatePlan(EMPTY_PLAN, 'stop', '  Bajo el mínimo  '),
      'salida',
      'En el objetivo',
    )
    const rows = planRows(plan)
    expect(rows.find((row) => row.id === 'stop')?.text).toBe('Bajo el mínimo')
    expect(rows.find((row) => row.id === 'mercado')?.text).toBe(PLAN_MISSING)
    expect(planProgress(plan)).toBe(
      `2 de ${PLAN_FIELDS.length} partes escritas`,
    )
    expect(updatePlan(EMPTY_PLAN, 'pausa', 'y'.repeat(999)).pausa).toHaveLength(
      PLAN_MAX_LENGTH,
    )
  })
})

describe('dated figures and lesson data', () => {
  it('formats the quoted figures from their constants', () => {
    expect(styleFacts()).toMatchObject({
      perShare: '$0,005',
      minOrder: '$1,00',
      clearing: '$0,10',
      activeReturn: '11,4%',
      marketReturn: '17,9%',
      capitalGains: '15%',
    })
    expect(testingFacts()).toMatchObject({
      predictors: '97',
      outOfSample: '26%',
      postPublication: '58%',
    })
    expect(evidenceFacts()).toMatchObject({
      topDaily: '0,38%',
      repeatLow: '90%',
      repeatHigh: '92%',
      ig: '70%',
      cnmvShare: '82%',
      cnmvCostShare: '63%',
    })
  })

  it('ends with the review and a five-question quiz', () => {
    expect(SECTIONS[SECTIONS.length - 1].id).toBe('repaso')
    expect(new Set(SECTIONS.map((section) => section.id)).size).toBe(
      SECTIONS.length,
    )
    expect(KEY_POINTS).toHaveLength(5)
    expect(QUIZ).toHaveLength(5)
    for (const question of QUIZ) {
      expect(question.options).toHaveLength(4)
      expect(question.options.map((option) => option.id)).toContain(
        question.answer,
      )
    }
  })

  it('separates thousands with a no-break space in reader-facing text', () => {
    const text = stringsOf([
      ANATOMY_PARTS,
      BACKTEST_CASES,
      EVIDENCE_ROWS,
      KEY_POINTS,
      PLAN_FIELDS,
      QUIZ,
      STRATEGY_READINGS,
    ])
    for (const line of text) expect(line).not.toMatch(/\d \d{3}(?!\d)/)
  })
})
