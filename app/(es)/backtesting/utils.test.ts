import { describe, expect, it } from 'vitest'

import {
  DATA_CASES,
  DATA_ROWS,
  DSR_EXAMPLE,
  FLAWS,
  HAIRCUT_EXAMPLE,
  KEY_POINTS,
  METRIC_ROWS,
  METRICS_FIELDS,
  MINTRL_EXAMPLE,
  PROTOCOL_STEPS,
  QUIZ,
  SECTIONS,
  SOURCES,
  STW_ROWS,
  TERMS,
  TOOL_ROWS,
  TURNOVER_FIELDS,
  WALK_SPAN,
} from '@/app/(es)/backtesting/constants'
import type {
  MetricsInput,
  TrackRecordInput,
  TurnoverInput,
} from '@/app/(es)/backtesting/types'
import {
  backtestMetrics,
  bankRoundTrip,
  bootstrapLab,
  combinations,
  costRows,
  costsFacts,
  dataFacts,
  deflatedSharpe,
  deflationThreshold,
  drillFeedback,
  drillOptions,
  drillRound,
  expectedMaximum,
  haircutSharpe,
  historyFacts,
  luckySharpe,
  metricsFacts,
  metricsLab,
  minBacktestYears,
  minTrackRecord,
  minTrackYears,
  multipleTestP,
  noiseSearch,
  normalCdf,
  normalQuantile,
  overfitLab,
  probabilisticSharpe,
  provableSharpe,
  resampleTrades,
  roundTrials,
  sampleTrades,
  sharpeBand,
  stwRows,
  trackRecord,
  trackRecordLab,
  tradeHistory,
  tradePath,
  trialsFacts,
  trialsForSharpe,
  turnoverCost,
  turnoverLab,
  validationFacts,
  walkRows,
  walkTicks,
} from '@/app/(es)/backtesting/utils'

/** Every string inside a value, however deeply nested. */
const stringsOf = (value: unknown): string[] => {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(stringsOf)
  if (typeof value === 'object' && value !== null)
    return Object.values(value).flatMap(stringsOf)
  return []
}

const METRICS_DEFAULT = Object.fromEntries(
  METRICS_FIELDS.map((field) => [field.id, field.initial]),
) as MetricsInput

const TURNOVER_DEFAULT = Object.fromEntries(
  TURNOVER_FIELDS.map((field) => [field.id, field.initial]),
) as TurnoverInput

/** Daily data, normal returns, tested against zero. */
const dailyAgainstZero = (sharpe: number, alpha = 0.05): TrackRecordInput => ({
  sharpe,
  threshold: 0,
  alpha,
  skew: 0,
  kurtosis: 3,
  periodsPerYear: 252,
})

describe('the normal distribution', () => {
  it('matches known values of Φ and Φ⁻¹', () => {
    expect(normalCdf(0)).toBeCloseTo(0.5, 7)
    expect(normalCdf(-1)).toBeCloseTo(0.158655254, 6)
    expect(normalCdf(1.959963985)).toBeCloseTo(0.975, 6)
    expect(normalQuantile(0.95)).toBeCloseTo(1.644853627, 6)
    expect(normalQuantile(0.975)).toBeCloseTo(1.959963985, 6)
    expect(normalQuantile(0.01)).toBeCloseTo(-2.326347874, 6)
    expect(normalQuantile(1e-6)).toBeCloseTo(-4.753424309, 5)
  })

  it('inverts in both tails and the middle', () => {
    for (const p of [1e-4, 0.01, 0.02, 0.3, 0.5, 0.8, 0.99, 0.9999])
      expect(normalCdf(normalQuantile(p))).toBeCloseTo(p, 6)
  })
})

describe('the best of N lucky tries', () => {
  it('reproduces the expected maximum of N normal draws', () => {
    const anchors: [number, number][] = [
      [2, 0.51976],
      [4, 1.05212],
      [7, 1.38677],
      [10, 1.5746],
      [20, 1.90071],
      [45, 2.23564],
      [100, 2.5306],
      [720, 3.16051],
      [1000, 3.25512],
      [10000, 3.86066],
    ]
    for (const [trials, value] of anchors)
      expect(expectedMaximum(trials)).toBeCloseTo(value, 4)
    expect(expectedMaximum(1)).toBe(0)
  })

  it('gives the 45 and 7 trials of Bailey et al. (2014), and about 720 for a decade', () => {
    expect(trialsForSharpe(5, 1)).toBeCloseTo(45.05, 1)
    expect(trialsForSharpe(2, 1)).toBeCloseTo(7.36, 1)
    expect(roundTrials(trialsForSharpe(5, 1))).toBe(45)
    expect(roundTrials(trialsForSharpe(2, 1))).toBe(7)
    expect(roundTrials(trialsForSharpe(10, 1))).toBe(720)
  })

  it('reproduces the minimum backtest lengths of the formula sheet', () => {
    expect(minBacktestYears(45, 1)).toBeCloseTo(5.0, 1)
    expect(minBacktestYears(7, 1)).toBeCloseTo(1.92, 2)
    expect(minBacktestYears(20, 1)).toBeCloseTo(3.61, 2)
    expect(minBacktestYears(100, 1)).toBeCloseTo(6.4, 1)
    expect(minBacktestYears(1000, 1)).toBeCloseTo(10.6, 1)
  })

  it('scales the lucky Sharpe with the years of data', () => {
    expect(luckySharpe(100, 5)).toBeCloseTo(1.1317, 3)
    expect(luckySharpe(10, 2)).toBeCloseTo(1.11, 2)
    expect(luckySharpe(100, 2)).toBeCloseTo(1.79, 2)
  })
})

describe('deflatedSharpe', () => {
  it('reproduces the worked example of Bailey and López de Prado (2014)', () => {
    expect(deflationThreshold(DSR_EXAMPLE)).toBeCloseTo(0.1132, 4)
    expect(deflationThreshold(DSR_EXAMPLE) * Math.sqrt(250)).toBeCloseTo(
      1.789,
      3,
    )
    expect(deflatedSharpe(DSR_EXAMPLE)).toBeCloseTo(0.9004, 3)
    expect(deflatedSharpe({ ...DSR_EXAMPLE, trials: 46 })).toBeCloseTo(
      0.9505,
      3,
    )
  })

  it('crosses 95% near 88 trials when returns are normal', () => {
    const normal = { ...DSR_EXAMPLE, skew: 0, kurtosis: 3 }
    expect(deflatedSharpe({ ...normal, trials: 88 })).toBeCloseTo(0.9505, 3)
    expect(deflatedSharpe({ ...normal, trials: 100 })).toBeCloseTo(0.9428, 3)
  })
})

describe('probabilisticSharpe and minTrackRecord', () => {
  it('gives the PSR of an annual Sharpe of 1 on daily data', () => {
    const daily = (years: number) =>
      probabilisticSharpe({
        sharpe: 1 / Math.sqrt(252),
        threshold: 0,
        observations: 252 * years,
        skew: 0,
        kurtosis: 3,
      })
    expect(daily(1)).toBeCloseTo(0.8406, 3)
    expect(daily(3)).toBeCloseTo(0.9581, 3)
  })

  it('reproduces the examples of Bailey and López de Prado (2012)', () => {
    expect(minTrackRecord(MINTRL_EXAMPLE)).toBeCloseTo(688.2, 1)
    expect(minTrackYears(MINTRL_EXAMPLE)).toBeCloseTo(2.73, 2)
    expect(
      minTrackYears({ ...MINTRL_EXAMPLE, periodsPerYear: 52 }),
    ).toBeCloseTo(2.83, 2)
    expect(
      minTrackYears({ ...MINTRL_EXAMPLE, periodsPerYear: 12 }),
    ).toBeCloseTo(3.24, 2)
    const hedge = {
      ...MINTRL_EXAMPLE,
      periodsPerYear: 12,
      skew: -0.72,
      kurtosis: 5.78,
    }
    expect(minTrackRecord(hedge)).toBeCloseTo(59.9, 1)
    expect(minTrackYears(hedge)).toBeCloseTo(4.99, 2)
  })

  it('needs about 10.8 years for a Sharpe of 0.5 and 2.7 for a Sharpe of 1', () => {
    expect(minTrackYears(dailyAgainstZero(0.25))).toBeCloseTo(43.3, 1)
    expect(minTrackYears(dailyAgainstZero(0.5))).toBeCloseTo(10.83, 2)
    expect(minTrackYears(dailyAgainstZero(0.75))).toBeCloseTo(4.82, 2)
    expect(minTrackYears(dailyAgainstZero(1))).toBeCloseTo(2.715, 2)
    expect(minTrackYears(dailyAgainstZero(1.5))).toBeCloseTo(1.212, 2)
    expect(minTrackYears(dailyAgainstZero(2))).toBeCloseTo(0.686, 2)
    expect(
      minTrackYears({ ...dailyAgainstZero(0.5), skew: -1, kurtosis: 6 }),
    ).toBeCloseTo(11.18, 2)
    expect(
      minTrackYears({ ...dailyAgainstZero(1), skew: -1, kurtosis: 6 }),
    ).toBeCloseTo(2.893, 2)
    expect(minTrackYears(dailyAgainstZero(0.5, 0.1))).toBeCloseTo(6.58, 2)
    expect(minTrackYears(dailyAgainstZero(0.5, 0.01))).toBeCloseTo(21.66, 2)
    expect(
      minTrackYears({ ...dailyAgainstZero(1), periodsPerYear: 12 }),
    ).toBeCloseTo(2.9, 1)
  })

  it('cannot prove a Sharpe that does not beat the threshold', () => {
    expect(minTrackRecord({ ...MINTRL_EXAMPLE, threshold: 2 })).toBe(Infinity)
  })
})

describe('haircutSharpe', () => {
  it('reproduces the example of Harvey and Liu (2015)', () => {
    const haircut = haircutSharpe(HAIRCUT_EXAMPLE)
    expect(haircut.tStat).toBeCloseTo(3.3541, 4)
    expect(haircut.pSingle).toBeCloseTo(0.0008, 4)
    expect(haircut.pMultiple).toBeCloseTo(0.15, 2)
    expect(haircut.sharpe).toBeCloseTo(0.32, 2)
  })

  it('turns a p-value of 0.05 into 0.40 after ten tests', () => {
    expect(multipleTestP(0.05, 10)).toBeCloseTo(0.401, 3)
    expect(multipleTestP(0.05, 1)).toBeCloseTo(0.05, 12)
  })

  it('cuts to zero when the search is large enough', () => {
    expect(
      haircutSharpe({ ...HAIRCUT_EXAMPLE, sharpe: 0.2, tests: 10000 }).sharpe,
    ).toBeLessThan(0.01)
  })
})

describe('combinations', () => {
  it('counts the CSCV splits of Bailey et al. (2017)', () => {
    expect(combinations(16, 8)).toBe(12870)
    expect(combinations(4, 2)).toBe(6)
  })
})

describe('backtestMetrics', () => {
  it('works out a four-trade example by hand', () => {
    // Account 1 → 1,1 → 1,045 → 1,254 → 1,1286 over one year of four trades.
    const metrics = backtestMetrics([0.1, -0.05, 0.2, -0.1], 4)
    expect(metrics.cagr).toBeCloseTo(0.1286, 4)
    expect(metrics.sharpe).toBeCloseTo(0.54471, 4)
    expect(metrics.sortino).toBeCloseTo(1.34164, 4)
    expect(metrics.maxDrawdown).toBeCloseTo(0.1, 10)
    expect(metrics.profitFactor).toBeCloseTo(2, 10)
    expect(metrics.winRate).toBe(0.5)
    expect(metrics.expectancy).toBeCloseTo(0.0375, 10)
    expect(metrics.trades).toBe(4)
  })

  it('reports no losses as infinite ratios', () => {
    const metrics = backtestMetrics([0.01, 0.02, 0.03], 3)
    expect(metrics.profitFactor).toBe(Infinity)
    expect(metrics.sortino).toBe(Infinity)
    expect(metrics.maxDrawdown).toBe(0)
  })
})

describe('the metrics lab', () => {
  it('keeps the measured Sharpe inside its band about nine times in ten', () => {
    const band = sharpeBand(METRICS_DEFAULT)
    const samples = 400
    let inside = 0
    for (let sample = 0; sample < samples; sample++) {
      const { sharpe } = backtestMetrics(
        sampleTrades(METRICS_DEFAULT, sample),
        50,
      )
      if (sharpe >= band.low && sharpe <= band.high) inside++
    }
    expect(inside / samples).toBeGreaterThan(0.85)
    expect(inside / samples).toBeLessThan(0.95)
  })

  it('gives the default band a true Sharpe of 0.71 and a width above 2', () => {
    const band = sharpeBand(METRICS_DEFAULT)
    expect(band.trueSharpe).toBeCloseTo(0.7071, 4)
    expect(band.high - band.low).toBeGreaterThan(2)
  })

  it('draws the same trades for the same sample', () => {
    expect(sampleTrades(METRICS_DEFAULT, 3)).toEqual(
      sampleTrades(METRICS_DEFAULT, 3),
    )
    expect(sampleTrades(METRICS_DEFAULT, 3)).not.toEqual(
      sampleTrades(METRICS_DEFAULT, 4),
    )
  })

  it('plots one point per trade plus the start', () => {
    const view = metricsLab(METRICS_DEFAULT, 0)
    expect(view.data).toHaveLength(METRICS_DEFAULT.trades + 1)
    expect(view.stats).toHaveLength(8)
  })
})

describe('the overfitting lab', () => {
  it('finds a best in-sample Sharpe near the expected maximum', () => {
    const bests = Array.from(
      { length: 20 },
      (_, sample) => noiseSearch(100, 5, sample).inSample,
    )
    const average = bests.reduce((total, value) => total + value, 0) / 20
    expect(average).toBeGreaterThan(0.8)
    expect(average).toBeLessThan(1.5)
  })

  it('shows no edge after the choice, on average', () => {
    const after = Array.from(
      { length: 40 },
      (_, sample) => noiseSearch(50, 3, sample).outOfSample,
    )
    const average = after.reduce((total, value) => total + value, 0) / 40
    expect(Math.abs(average)).toBeLessThan(0.4)
  })

  it('splits the path at the end of the chosen years', () => {
    const view = overfitLab({ trials: 30, years: 4, reported: 1.5 }, 0)
    expect(view.data).toHaveLength(4 * 12 + 24 + 1)
    expect(view.data[48].dentro).toBe(view.data[48].fuera)
    expect(view.data[49].dentro).toBeNull()
    expect(view.data[47].fuera).toBeNull()
  })

  it('deflates an advertised Sharpe of 1.5 from 100 variants over 5 years', () => {
    const view = overfitLab({ trials: 100, years: 5, reported: 1.5 }, 0)
    expect(view.stats.find((stat) => stat.id === 'deflactado')?.value).toBe(
      '79,4%',
    )
  })
})

describe('the data drill', () => {
  it('shows every case once per lap, with four distinct options', () => {
    const seen = new Set<string>()
    for (let turn = 1; turn <= DATA_CASES.length; turn++) {
      const round = drillRound(turn)
      seen.add(round.item.id)
      expect(round.options).toHaveLength(4)
      expect(new Set(round.options).size).toBe(4)
      expect(round.options).toContain(round.item.flaw)
    }
    expect(seen.size).toBe(DATA_CASES.length)
    expect(drillRound(1)).toEqual(drillRound(1 + DATA_CASES.length))
  })

  it('covers every flaw at least twice', () => {
    for (const flaw of FLAWS)
      expect(
        DATA_CASES.filter((item) => item.flaw === flaw.id).length,
      ).toBeGreaterThanOrEqual(2)
  })

  it('marks the right answer and the wrong pick', () => {
    const round = drillRound(1)
    const wrong =
      round.options.find((id) => id !== round.item.flaw) ?? 'ajustes'
    const options = drillOptions(round, wrong, () => undefined)
    expect(options.find((option) => option.id === round.item.flaw)?.state).toBe(
      'correct',
    )
    expect(options.find((option) => option.id === wrong)?.state).toBe('wrong')
    expect(drillFeedback(round, wrong)).toMatch(/^Es «/)
    expect(drillFeedback(round, round.item.flaw)).toMatch(/^Correcto\./)
  })
})

describe('turnoverCost', () => {
  it('works out the default settings', () => {
    // $1 on $2 000 is 0,05% plus 0,1% of spread: 0,15% an order, 0,3% a round trip.
    const cost = turnoverCost(TURNOVER_DEFAULT, 'dolares')
    expect(cost.perOrder).toBeCloseTo(0.0015, 12)
    expect(cost.roundTrip).toBeCloseTo(0.003, 12)
    expect(cost.totalYear).toBeCloseTo(0.072, 12)
    expect(cost.net).toBeCloseTo(0.008, 12)
    expect(cost.breakEven).toBeCloseTo(26.667, 3)
    expect(cost.monthlyTurnover).toBeCloseTo(2, 12)
  })

  it('adds the bank round trip when the account starts in colones', () => {
    expect(bankRoundTrip()).toBeCloseTo(0.03125, 12)
    const cost = turnoverCost(TURNOVER_DEFAULT, 'colones')
    expect(cost.currencyYear).toBeCloseTo(0.03125, 12)
    expect(cost.net).toBeCloseTo(-0.02325, 12)
    expect(cost.breakEven).toBeCloseTo(16.25, 10)
  })

  it('breaks even at 20 round trips for 8% gross and 0,4% a round trip', () => {
    const cost = turnoverCost(
      { edge: 0.08, trips: 20, account: 1000, commission: 0, spread: 0.002 },
      'dolares',
    )
    expect(cost.breakEven).toBeCloseTo(20, 10)
    expect(cost.net).toBeCloseTo(0, 12)
  })

  it('never pays when the currency cost alone beats the edge', () => {
    const cost = turnoverCost({ ...TURNOVER_DEFAULT, edge: 0.03 }, 'colones')
    expect(cost.breakEven).toBeNull()
  })

  it('has no break-even when trading is free', () => {
    const cost = turnoverCost(
      { ...TURNOVER_DEFAULT, commission: 0, spread: 0 },
      'dolares',
    )
    expect(cost.breakEven).toBe(Infinity)
  })

  it('draws the net line from 0 to 120 round trips', () => {
    const view = turnoverLab(TURNOVER_DEFAULT, 'dolares')
    expect(view.data).toHaveLength(121)
    expect(view.data[0].neta).toBeCloseTo(0.08, 12)
    expect(view.data[24].neta).toBeCloseTo(0.008, 12)
  })
})

describe('the bootstrap lab', () => {
  it('measures a short record by hand', () => {
    expect(tradePath([2, -1, -1, 2, -1])).toEqual({
      drawdown: 2,
      total: 1,
      streak: 2,
    })
  })

  it('builds 100 trades of +1,9R or −1,1R', () => {
    const history = tradeHistory(0)
    expect(history).toHaveLength(100)
    for (const trade of history) expect([1.9, -1.1]).toContain(trade)
  })

  it('keeps the total when it only shuffles the order', () => {
    const result = resampleTrades(0, 'barajar')
    expect(result.drawdowns).toHaveLength(1000)
    for (const total of result.totals)
      expect(total).toBeCloseTo(result.historical.total, 8)
    expect(result.drawdowns).toEqual(
      [...result.drawdowns].sort((a, b) => a - b),
    )
  })

  it('changes the total when it draws with replacement', () => {
    const result = resampleTrades(0, 'reponer')
    expect(result.totals[0]).toBeLessThan(result.totals[999])
  })

  it('adds up the histogram to every resample', () => {
    const view = bootstrapLab(0, 'barajar')
    const total = view.data.reduce((sum, datum) => sum + Number(datum.share), 0)
    expect(total).toBeCloseTo(1, 10)
  })
})

describe('the walk-forward diagram', () => {
  it('keeps every test window before the final reserve', () => {
    const rows = walkRows()
    const reserve = rows[rows.length - 1].segments[0]
    expect(parseFloat(reserve.style.left)).toBeCloseTo(90, 8)
    expect(parseFloat(reserve.style.width)).toBeCloseTo(10, 8)
    for (const row of rows.slice(0, -1)) {
      const test = row.segments[row.segments.length - 1]
      expect(
        parseFloat(test.style.left) + parseFloat(test.style.width),
      ).toBeLessThanOrEqual(90 + 1e-9)
    }
  })

  it('labels a tick every two years', () => {
    expect(walkTicks().map((tick) => tick.label)).toEqual([
      '0',
      '2',
      '4',
      '6',
      '8',
      String(WALK_SPAN),
    ])
  })
})

describe('the track-record lab', () => {
  it('needs 10,8 years for a daily Sharpe of 0.5', () => {
    const result = trackRecord(
      { sharpe: 0.5, skew: 0, kurtosis: 3, years: 3 },
      'diaria',
      '95',
    )
    expect(result.years).toBeCloseTo(10.83, 2)
    expect(result.probability).toBeCloseTo(0.8066, 3)
  })

  it('finds the Sharpe a history can prove', () => {
    const shape = { alpha: 0.05, skew: 0, kurtosis: 3, periodsPerYear: 252 }
    const provable = provableSharpe(3, shape) ?? 0
    expect(
      minTrackYears({ ...shape, sharpe: provable, threshold: 0 }),
    ).toBeCloseTo(3, 6)
    expect(
      provableSharpe(1, {
        alpha: 0.01,
        skew: 0,
        kurtosis: 15,
        periodsPerYear: 12,
      }),
    ).toBeNull()
  })

  it('highlights the reader’s bar after the reference bars', () => {
    const view = trackRecordLab(
      { sharpe: 0.5, skew: 0, kurtosis: 3, years: 3 },
      'diaria',
      '95',
    )
    expect(view.data).toHaveLength(6)
    expect(view.data[5].years).toBeCloseTo(10.83, 2)
  })
})

describe('the facts quoted in the prose', () => {
  it('match the papers', () => {
    const trials = trialsFacts()
    expect(trials.longTrials).toBe('45')
    expect(trials.shortTrials).toBe('7')
    expect(trials.decadeTrials).toBe('720')
    expect(trials.grid).toBe('1 000')
    expect(trials.dsrValue).toBe('90%')
    expect(trials.passingValue).toBe('95,05%')
    expect(trials.pSingle).toBe('0,0008')
    expect(trials.pMultiple).toBe('0,15')
    expect(trials.haircutValue).toBe('0,32')
    expect(trials.smallMultiple).toBe('0,40')
    expect(trials.stwRules).toBe('7 846')

    const history = historyFacts()
    expect(history.daily).toBe('2,73')
    expect(history.weekly).toBe('2,83')
    expect(history.monthly).toBe('3,24')
    expect(history.hedge).toBe('4,99')
    expect(history.modestYears).toBe('10,8')
    expect(history.goodYears).toBe('2,7')

    expect(validationFacts().combinations).toBe('12 870')
    expect(metricsFacts().ratio).toBe('0,40')
    expect(metricsFacts().submitted).toBe('7 152')
    expect(dataFacts().dividendFactor).toBe('0,9968')
    expect(dataFacts().egbGap).toBe('0,9')
    expect(costsFacts().fxRoundTrip).toBe('3,1%')
    expect(costsFacts().halfMonthlyTrips).toBe('6')
  })

  it('formats the comparison tables', () => {
    expect(stwRows()[3].cells).toEqual({
      tramo: 'Fuera de la muestra',
      rendimiento: '14,41%',
      nominal: '0,004',
      corregido: '0,341',
    })
    expect(costRows()[0].cells.costo).toBe('Cerca de 3,1%')
  })
})

describe('the lesson', () => {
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

  it('gives every source a dated, absolute link and unique ids', () => {
    const sources = Object.values(SOURCES)
    expect(new Set(sources.map((source) => source.id)).size).toBe(
      sources.length,
    )
    for (const source of sources) {
      expect(source.url).toMatch(/^https:\/\//)
      expect(source.accessed).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(source.published).toMatch(/^\d{4}(-\d{2}){0,2}$/)
    }
    const terms = Object.values(TERMS)
    expect(new Set(terms.map((term) => term.id)).size).toBe(terms.length)
  })

  it('separates thousands with a no-break space and uses no em dash', () => {
    const text = [
      ...stringsOf([
        DATA_CASES,
        DATA_ROWS,
        FLAWS,
        KEY_POINTS,
        METRIC_ROWS,
        PROTOCOL_STEPS,
        QUIZ,
        STW_ROWS,
        TERMS,
        TOOL_ROWS,
      ]),
      ...stringsOf([
        trialsFacts(),
        historyFacts(),
        dataFacts(),
        costsFacts(),
        validationFacts(),
        metricsFacts(),
        costRows(),
        stwRows(),
      ]),
      metricsLab(METRICS_DEFAULT, 0).reading,
      overfitLab({ trials: 1000, years: 5, reported: 1.5 }, 0).reading,
      turnoverLab(TURNOVER_DEFAULT, 'colones').reading,
      bootstrapLab(0, 'reponer').reading,
      trackRecordLab(
        { sharpe: 0.25, skew: -3, kurtosis: 15, years: 1 },
        'mensual',
        '99',
      ).reading,
    ]
    for (const line of text) {
      expect(line).not.toMatch(/\d \d{3}(?!\d)/)
      expect(line).not.toContain('—')
    }
  })
})
