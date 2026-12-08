import { describe, expect, it } from 'vitest'

import {
  BREADTHS,
  OVERFIT_MAX_RUNS,
  TREND_INDEX,
  TREND_ROUNDS,
} from '@/app/(es)/analisis-tecnico/constants'
import type {
  LevelRead,
  OverfitRun,
  PairScore,
} from '@/app/(es)/analisis-tecnico/types'
import {
  averageView,
  breakoutVolumeRatio,
  buildBars,
  buyAndHold,
  canAdvanceRun,
  classifySwings,
  divergencePeaks,
  divergenceScene,
  findSwings,
  gainBetween,
  judgeLevel,
  levelView,
  listPairs,
  marketCloses,
  nextRun,
  overfitRun,
  overfitView,
  pickBest,
  readLevel,
  readRsi,
  redundancyShares,
  rsiView,
  runCrossover,
  scorePairs,
  tallyRuns,
  trendAnatomyScene,
  trendIndexRows,
  trendRoundLabel,
} from '@/app/(es)/analisis-tecnico/utils'
import type { Bar } from '@/lib/market/types'

const level = (parts: Partial<LevelRead>): LevelRead => ({
  price: 100,
  resistance: [],
  support: [],
  crossings: [],
  ...parts,
})

const score = (train: number, fast: number): PairScore => ({
  kind: 'sma',
  fast,
  slow: 20,
  train,
  test: 0,
})

describe('runCrossover', () => {
  // The fast line crosses above at session 2 and back below at session 4.
  const closes = [10, 10, 12, 15, 13.2, 11]
  const fast = [null, 1, 3, 3, 1, 1]
  const slow = [null, 2, 2, 2, 2, 2]

  it('buys and sells at the close of each crossing', () => {
    const outcome = runCrossover(closes, fast, slow, 0)
    expect(outcome.signals).toEqual([
      { at: 2, dir: 1 },
      { at: 4, dir: -1 },
    ])
    expect(outcome.trades).toHaveLength(1)
    expect(outcome.trades[0]).toMatchObject({
      entryAt: 2,
      entry: 12,
      exitAt: 4,
      exit: 13.2,
    })
    expect(outcome.trades[0].gain).toBeCloseTo(0.1, 10)
    expect(outcome.equity.map((value) => Number(value.toFixed(4)))).toEqual([
      1, 1, 1, 1.25, 1.1, 1.1,
    ])
    expect(outcome.result).toBeCloseTo(0.1, 10)
    expect(outcome.closed).toBe(1)
    expect(outcome.whipsaws).toBe(0)
  })

  it('charges the cost on the purchase and on the sale', () => {
    const outcome = runCrossover(closes, fast, slow, 0.01)
    // 1 × 0.99 / 12 units, sold at 13.2 and charged again.
    expect(outcome.result).toBeCloseTo(0.99 * 0.99 * 1.1 - 1, 10)
    expect(outcome.trades[0].gain).toBeCloseTo(0.99 * 0.99 * 1.1 - 1, 10)
  })

  it('values a position still open at the last close', () => {
    const outcome = runCrossover(
      [10, 10, 12, 15],
      [null, 1, 3, 3],
      [null, 2, 2, 2],
      0,
    )
    expect(outcome.closed).toBe(0)
    expect(outcome.trades).toEqual([
      { entryAt: 2, entry: 12, exitAt: null, exit: 15, gain: 0.25 },
    ])
    expect(outcome.result).toBeCloseTo(0.25, 10)
    expect(outcome.whipsaws).toBe(0)
  })

  it('counts a purchase sold lower as a false signal', () => {
    const outcome = runCrossover(
      [10, 10, 12, 11, 11],
      [null, 1, 3, 1, 1],
      [null, 2, 2, 2, 2],
      0,
    )
    expect(outcome.whipsaws).toBe(1)
    expect(outcome.trades[0].gain).toBeCloseTo(11 / 12 - 1, 10)
  })

  it('ignores a sell signal while it holds nothing', () => {
    const outcome = runCrossover(
      [10, 10, 10, 10],
      [null, 3, 1, 3],
      [null, 2, 2, 2],
      0,
    )
    expect(outcome.signals.map((signal) => signal.dir)).toEqual([-1, 1])
    expect(outcome.trades).toHaveLength(1)
    expect(outcome.trades[0].entryAt).toBe(3)
  })

  it('stays in cash when the lines never cross', () => {
    const outcome = runCrossover([10, 11, 12], [3, 3, 3], [2, 2, 2], 0.01)
    expect(outcome.trades).toEqual([])
    expect(outcome.equity).toEqual([1, 1, 1])
    expect(outcome.result).toBe(0)
  })
})

describe('buyAndHold and gainBetween', () => {
  it('pays the cost once', () => {
    expect(buyAndHold([10, 12], 0.01)).toBeCloseTo(0.188, 10)
    expect(buyAndHold([10, 12], 0)).toBeCloseTo(0.2, 10)
  })

  it('measures the gain between two sessions of an equity curve', () => {
    expect(gainBetween([1, 1.1, 0.99], 1, 2)).toBeCloseTo(-0.1, 10)
    expect(gainBetween([1, 1.1, 0.99], 0, 1)).toBeCloseTo(0.1, 10)
  })
})

describe('the overfitting search', () => {
  it('tries as many combinations as each option says', () => {
    BREADTHS.forEach((breadth) => {
      expect(breadth.label).toBe(
        `${listPairs(breadth.value).length} combinaciones`,
      )
    })
  })

  it('scores nothing on a flat price', () => {
    const flat = Array.from({ length: 120 }, () => 100)
    scorePairs(flat, listPairs('pocas'), 50, 30, 0.001).forEach((item) => {
      expect(item.train).toBe(0)
      expect(item.test).toBe(0)
    })
  })

  it('keeps the earlier pair when two tie', () => {
    expect(pickBest([score(0.1, 5), score(0.1, 10)]).fast).toBe(5)
    expect(pickBest([score(-0.2, 5), score(-0.1, 10)]).fast).toBe(10)
  })

  it('averages the chosen pair over the series seen', () => {
    const run = (train: number, test: number, holdTest: number) =>
      ({
        run: 1,
        tested: 6,
        best: { ...score(train, 5), test },
        holdTrain: 0,
        holdTest,
        winners: 3,
      }) satisfies OverfitRun
    const tally = tallyRuns([run(0.2, -0.1, 0.05), run(0.1, 0.04, 0.01)])
    expect(tally.runs).toBe(2)
    expect(tally.meanTrain).toBeCloseTo(0.15, 10)
    expect(tally.meanTest).toBeCloseTo(-0.03, 10)
    expect(tally.repeated).toBe(1)
    expect(tally.beatHold).toBe(1)
  })

  it('shows a gap on the first series', () => {
    const first = overfitRun(1, 'muchas')
    expect(first.best.test).toBeLessThan(first.best.train)
    expect(first.best.test).toBeLessThan(first.holdTest)
  })

  it('finds a better first half the wider it searches, and no edge after', () => {
    const tallies = BREADTHS.map((breadth) =>
      tallyRuns(
        Array.from({ length: OVERFIT_MAX_RUNS }, (_, index) =>
          overfitRun(index + 1, breadth.value),
        ),
      ),
    )
    tallies.forEach((tally) => {
      expect(tally.meanTest).toBeLessThan(tally.meanTrain)
      expect(Math.abs(tally.meanTest)).toBeLessThan(0.02)
    })
    expect(tallies[0].meanTrain).toBeLessThan(tallies[1].meanTrain)
    expect(tallies[1].meanTrain).toBeLessThan(tallies[2].meanTrain)
  })

  it('stops at the last series the demo offers', () => {
    expect(nextRun(1, 1)).toBe(2)
    expect(nextRun(OVERFIT_MAX_RUNS - 1, 50)).toBe(OVERFIT_MAX_RUNS)
    expect(canAdvanceRun(OVERFIT_MAX_RUNS)).toBe(false)
    expect(overfitView(2, 'pocas').tally).toContain('las 2 series')
  })
})

describe('judgeLevel', () => {
  it('calls a line that held from both sides a clear level', () => {
    const verdict = judgeLevel(
      level({
        resistance: [5, 10, 15],
        support: [25],
        crossings: [{ at: 20, dir: 1 }],
      }),
    )
    expect(verdict.name).toBe('Claro')
    expect(verdict.text).toContain('3 veces como resistencia')
    expect(verdict.text).toContain('una vez como soporte')
    expect(verdict.text).toContain('cambio de papel')
  })

  it('reads a broken support that turned into resistance', () => {
    const verdict = judgeLevel(
      level({
        support: [5, 10],
        resistance: [25],
        crossings: [{ at: 20, dir: -1 }],
      }),
    )
    expect(verdict.text).toContain('2 veces como soporte')
    expect(verdict.text).toContain('hacia abajo')
  })

  it('does not call it a role change when the touches are on one side', () => {
    const verdict = judgeLevel(
      level({ resistance: [5, 10, 15], crossings: [{ at: 20, dir: 1 }] }),
    )
    expect(verdict.name).toBe('Claro')
    expect(verdict.text).not.toContain('cambio de papel')
    expect(verdict.text).toContain('una sola vez')
  })

  it('describes a break that came back', () => {
    const verdict = judgeLevel(
      level({
        resistance: [5, 10, 15],
        crossings: [
          { at: 20, dir: 1 },
          { at: 22, dir: -1 },
        ],
      }),
    )
    expect(verdict.text).toContain('volvió a cerrar del lado de antes')
  })

  it('grades the weaker cases', () => {
    expect(judgeLevel(level({ support: [5, 12] })).name).toBe('En formación')
    expect(judgeLevel(level({ resistance: [3] })).name).toBe('Débil')
    expect(judgeLevel(level({})).name).toBe('Sin historia')
    expect(judgeLevel(level({ crossings: [{ at: 4, dir: 1 }] })).name).toBe(
      'Débil',
    )
    expect(
      judgeLevel(
        level({
          resistance: [1, 2, 3],
          crossings: [
            { at: 4, dir: 1 },
            { at: 6, dir: -1 },
            { at: 8, dir: 1 },
          ],
        }),
      ).name,
    ).toBe('Sin nivel')
  })
})

describe('readLevel', () => {
  const bar = (h: number, l: number, c: number): Bar => ({
    o: c,
    h,
    l,
    c,
    v: 1,
  })

  it('counts a swing high near the line and each change of side', () => {
    const bars = [
      bar(101, 99, 100),
      bar(102, 100, 101),
      bar(105.1, 103, 104),
      bar(104, 102, 103),
      bar(103, 101, 102),
      bar(106, 104, 105.5),
    ]
    const read = readLevel(bars, 105, 0.3)
    expect(read.resistance).toEqual([2])
    expect(read.support).toEqual([])
    expect(read.crossings).toEqual([{ at: 5, dir: 1 }])
  })

  it('gives the lab its three teaching cases', () => {
    // The section text sends the reader to these three prices.
    expect(levelView(104).verdict.name).toBe('Claro')
    expect(levelView(104).verdict.text).toContain('3 veces como resistencia')
    expect(levelView(104).verdict.text).toContain('cambio de papel')
    expect(levelView(98).verdict.name).toBe('En formación')
    expect(levelView(101).verdict.name).toBe('Sin nivel')
  })

  it('backs a breakout with volume and leaves the false one without it', () => {
    expect(breakoutVolumeRatio('confirmada')).toBeGreaterThan(2)
    expect(breakoutVolumeRatio('fallida')).toBeLessThan(1)
  })
})

describe('the trend drill', () => {
  it('has an answer that matches the swings of every round', () => {
    TREND_ROUNDS.forEach((round) => {
      const swings = findSwings(round, buildBars(round))
      expect(classifySwings(swings), round.id).toBe(round.answer)
    })
  })

  it('numbers the rounds and starts again after the last', () => {
    expect(trendRoundLabel(1)).toBe('Ronda 1 de 9')
    expect(trendRoundLabel(10)).toBe('Ronda 1 de 9')
  })

  it('breaks the line before the lower high and the lower low', () => {
    const markers = trendAnatomyScene().markers ?? []
    const at = (text: string) =>
      markers.find((marker) => marker.text === text)?.at ?? -1
    expect(at('Rompe la línea')).toBeGreaterThan(0)
    expect(at('Rompe la línea')).toBeLessThan(at('Máximo más bajo'))
    expect(at('Máximo más bajo')).toBeLessThan(at('Mínimo más bajo'))
  })
})

describe('moving averages on the two example markets', () => {
  const settings = { kind: 'sma', fast: 10, slow: 30, cost: 0.001 } as const

  it('has the shape the trending series note describes', () => {
    const closes = marketCloses('tendencia')
    expect(closes).toHaveLength(214)
    expect(Math.abs(closes[61] / closes[0] - 1)).toBeLessThan(0.04)
    expect(closes[152] / closes[61]).toBeGreaterThan(1.25)
    expect(closes[213] / closes[152]).toBeLessThan(0.85)
  })

  it('beats holding in the trend and loses to it in the range', () => {
    const trend = averageView({ market: 'tendencia', ...settings })
    const range = averageView({ market: 'lateral', ...settings })
    const value = (view: typeof trend, id: string) =>
      view.stats.find((stat) => stat.id === id)?.value
    expect(value(trend, 'regla')).toBe('+27,0%')
    expect(value(trend, 'mantener')).toBe('+4,5%')
    expect(value(range, 'regla')).toBe('−16,4%')
    expect(value(range, 'falsas')).toBe('7 de 7')
  })
})

describe('the RSI', () => {
  it('counts readings, entries and dips', () => {
    const closes = [10, 10, 10, 11, 12, 12, 11, 10, 11]
    const line = [null, 50, 75, 80, 65, 75, 25, 20, 35]
    const read = readRsi(closes, line, 2)
    expect(read.measured).toBe(8)
    expect(read.overbought).toBe(3)
    expect(read.oversold).toBe(2)
    expect(read.entries).toEqual([
      { at: 2, isHigherLater: true },
      { at: 5, isHigherLater: false },
    ])
    expect(read.dips).toEqual([6])
    expect(read.peakAfterFirst).toBeCloseTo(0.2, 10)
  })

  it('stays overbought while the trend climbs and fails in the range', () => {
    const trend = rsiView('tendencia', 14)
    const range = rsiView('lateral', 14)
    const value = (view: typeof trend, id: string) =>
      view.stats.find((stat) => stat.id === id)?.value
    expect(value(trend, 'despues')).toBe('5 de 5')
    expect(value(range, 'despues')).toBe('0 de 2')
  })
})

describe('oscillator figures', () => {
  it('draws a divergence that turned and one that did not', () => {
    const turn = divergencePeaks('giro')
    expect(turn.highs[1]).toBeGreaterThan(turn.highs[0])
    expect(turn.readings[1]).toBeLessThan(turn.readings[0])
    const turnBars = divergenceScene('giro').bars
    expect(turnBars[turnBars.length - 1].c).toBeLessThan(turn.highs[0] - 5)

    const run = divergencePeaks('continua')
    expect(run.highs[2]).toBeGreaterThan(run.highs[1])
    expect(run.readings[2]).toBeLessThan(run.readings[1])
    const runBars = divergenceScene('continua').bars
    expect(runBars[runBars.length - 1].c).toBeGreaterThan(run.highs[2] + 3)
  })

  it('shows the three oscillators agreeing most of the time', () => {
    const shares = redundancyShares()
    expect(shares.pair).toBeGreaterThan(0.75)
    expect(shares.all).toBeGreaterThan(0.5)
  })
})

describe('trendIndexRows', () => {
  it('marks the approximate figures and leaves out the unresolved 2023', () => {
    const rows = trendIndexRows()
    expect(rows).toHaveLength(TREND_INDEX.length)
    expect(rows.find((row) => row.id === '2023')).toBeUndefined()
    expect(rows.find((row) => row.id === '2022')?.cells.resultado).toBe(
      'Cerca de +27%',
    )
    expect(rows.find((row) => row.id === '2024')?.cells.resultado).toBe(
      'Cerca de +2,6%',
    )
    expect(rows.find((row) => row.id === '2026')?.cells.resultado).toBe(
      '+11,15%',
    )
  })
})
