import { describe, expect, it } from 'vitest'

import {
  GAP_EXAMPLE,
  JOURNAL_MAX_R,
  JOURNAL_SAMPLE,
  STREAK_FIELDS,
} from '@/app/(es)/gestion-de-riesgo/constants'
import {
  addTrade,
  drawdownRows,
  duelSequence,
  gapLossR,
  gapScene,
  journalCurve,
  journalSummary,
  kellyCurve,
  kellySummary,
  leverageRun,
  logGrowth,
  longestLosingStreak,
  marginCallDrop,
  parseAmount,
  parseResult,
  positionSize,
  recoveryBars,
  recoveryPath,
  removeTrade,
  sanitizeTrades,
  simulateStreaks,
  sizerDefaults,
  streakLoss,
  streakPanel,
  toPositionInput,
  updateSizerInputs,
  wipeoutDrop,
} from '@/app/(es)/gestion-de-riesgo/utils'
import { initialValues } from '@/lib/controls/utils'

const STREAK_DEFAULTS = initialValues(STREAK_FIELDS)

describe('position size', () => {
  it('divides the money at risk by the distance to the stop', () => {
    const size = positionSize({
      account: 5000,
      risk: 0.01,
      entry: 50,
      stop: 47.5,
      commission: 0,
    })
    expect(size.status).toBe('ok')
    expect(size.units).toBe(20)
    expect(size.value).toBe(1000)
    expect(size.atRisk).toBe(50)
    expect(size.accountShare).toBeCloseTo(0.2)
  })

  it('solves the quiz example: $4 000, 1%, entry 20, stop 19', () => {
    const size = positionSize({
      account: 4000,
      risk: 0.01,
      entry: 20,
      stop: 19,
      commission: 0,
    })
    expect(size.units).toBe(40)
    expect(size.value).toBe(800)
    expect(size.atRisk).toBe(40)
  })

  it('works the same in colones', () => {
    const size = positionSize(toPositionInput(sizerDefaults().colones, 0.01))
    expect(size.units).toBe(20)
    expect(size.value).toBe(500000)
    expect(size.atRisk).toBe(25000)
  })

  it('takes commissions out of the budget and rounds units down', () => {
    const size = positionSize({
      account: 5000,
      risk: 0.01,
      entry: 50,
      stop: 47,
      commission: 10,
    })
    expect(size.exactUnits).toBeCloseTo(40 / 3)
    expect(size.units).toBe(13)
    expect(size.atRisk).toBe(13 * 3 + 10)
    expect(size.atRisk).toBeLessThanOrEqual(size.budget)
  })

  it('flags a position that costs more than the account', () => {
    const size = positionSize({
      account: 5000,
      risk: 0.01,
      entry: 50,
      stop: 49.9,
      commission: 0,
    })
    expect(size.status).toBe('apalancada')
    expect(size.units).toBe(500)
    expect(size.value).toBeCloseTo(25000)
    expect(size.cashUnits).toBe(100)
    expect(size.cashRisk).toBeCloseTo(10)
  })

  it('reads a stop above the entry as a short sale', () => {
    const size = positionSize({
      account: 5000,
      risk: 0.01,
      entry: 50,
      stop: 52.5,
      commission: 0,
    })
    expect(size.side).toBe('venta')
    expect(size.units).toBe(20)
  })

  it('reports the cases with nothing to size', () => {
    const base = { account: 5000, risk: 0.01, entry: 50, commission: 0 }
    expect(positionSize({ ...base, stop: 50 }).status).toBe('sin-distancia')
    expect(positionSize({ ...base, stop: 0 }).status).toBe('incompleto')
    expect(positionSize({ ...base, stop: 47.5, commission: 60 }).status).toBe(
      'sin-unidades',
    )
  })

  it('reads typed amounts with a comma or a point', () => {
    expect(parseAmount('47,5')).toBe(47.5)
    expect(parseAmount(' 47.5 ')).toBe(47.5)
    expect(parseAmount('')).toBe(0)
    expect(parseAmount('-3')).toBe(0)
    expect(parseAmount('abc')).toBe(0)
  })

  it('keeps each currency’s typed values apart', () => {
    const inputs = updateSizerInputs(
      sizerDefaults(),
      'colones',
      'stop',
      '24000',
    )
    expect(inputs.colones.stop).toBe('24000')
    expect(inputs.dollars).toEqual(sizerDefaults().dollars)
  })
})

describe('gaps', () => {
  it('turns the planned 1R loss into 2R when the price opens at 44', () => {
    expect(gapLossR(GAP_EXAMPLE)).toBe(-2)
  })

  it('draws a session that opens below the stop without trading at it', () => {
    const scene = gapScene()
    const gapped = scene.markers?.find((marker) => marker.side === 'over')
    const bar = gapped ? scene.bars[gapped.at] : undefined
    expect(bar?.o).toBe(GAP_EXAMPLE.open)
    expect(bar?.h).toBeLessThan(GAP_EXAMPLE.stop)
    expect(gapScene()).toBe(scene)
  })
})

describe('loss and recovery', () => {
  it('needs 100% to undo a 50% loss and 25% to undo a 20% loss', () => {
    const gains = Object.fromEntries(
      recoveryBars(0.2).map((bar) => [bar.level, bar.gain]),
    )
    expect(gains['20%']).toBeCloseTo(0.25)
    expect(gains['50%']).toBeCloseTo(1)
  })

  it('highlights only the chosen loss', () => {
    const bars = recoveryBars(0.75)
    const picked = bars.filter((bar) => bar.fill === 'var(--bear)')
    expect(picked).toHaveLength(1)
    expect(picked[0].level).toBe('75%')
  })

  it('starts the path at what is left and climbs back to the start', () => {
    const path = recoveryPath({ loss: 0.5, rate: 0.07 })
    expect(path[0].value).toBe(0.5)
    expect(Number(path[path.length - 1].value)).toBeGreaterThanOrEqual(1)
  })

  it('works out the gain each index drawdown needed', () => {
    expect(drawdownRows().map((row) => row.cells.ganancia)).toEqual([
      '+428,5%',
      '+103,3%',
      '+31,5%',
      '+20,9%',
    ])
  })
})

describe('losing streaks', () => {
  it('matches the cost of ten and twenty losses in a row', () => {
    expect(streakLoss(0.01, 10)).toBeCloseTo(0.0956, 4)
    expect(streakLoss(0.02, 10)).toBeCloseTo(0.1829, 4)
    expect(streakLoss(0.05, 10)).toBeCloseTo(0.4013, 4)
    expect(streakLoss(0.1, 10)).toBeCloseTo(0.6513, 4)
    expect(streakLoss(0.05, 20)).toBeCloseTo(0.6415, 4)
  })

  it('finds the longest run of losses', () => {
    expect(longestLosingStreak([true, false, false, true, false])).toBe(2)
    expect(longestLosingStreak([])).toBe(0)
  })

  it('gives the same runs every time', () => {
    expect(simulateStreaks(STREAK_DEFAULTS, 0)).toEqual(
      simulateStreaks(STREAK_DEFAULTS, 0),
    )
    expect(simulateStreaks(STREAK_DEFAULTS, 1)).not.toEqual(
      simulateStreaks(STREAK_DEFAULTS, 0),
    )
  })

  it('hits a deep drawdown more often when each trade risks more', () => {
    const low = simulateStreaks({ ...STREAK_DEFAULTS, risk: 0.01 }, 0)
    const high = simulateStreaks({ ...STREAK_DEFAULTS, risk: 0.05 }, 0)
    expect(high.hitShare).toBeGreaterThan(low.hitShare)
  })

  it('applies one sequence of outcomes to both sizes', () => {
    const duel = duelSequence(STREAK_DEFAULTS, 0)
    expect(duel.wins + duel.losses).toBe(STREAK_DEFAULTS.trades)
    expect(duel.data[0]).toEqual({ trade: 0, low: 100, high: 100 })
    expect(duel.high.drawdown).toBeGreaterThan(duel.low.drawdown)
  })

  it('computes only the view on screen', () => {
    expect(
      streakPanel('abanico', STREAK_DEFAULTS, 0).chart.series,
    ).toHaveLength(8)
    expect(
      streakPanel('comparacion', STREAK_DEFAULTS, 0).chart.data,
    ).toHaveLength(STREAK_DEFAULTS.trades + 1)
  })
})

describe('leverage', () => {
  it('calls for margin after a third of the price is gone at 2 to 1', () => {
    expect(marginCallDrop({ leverage: 2, maintenance: 0.5 })).toBeCloseTo(1 / 3)
  })

  it('closes a 30 to 1 position after a move of about 1,7%', () => {
    expect(marginCallDrop({ leverage: 30, maintenance: 0.5 })).toBeCloseTo(
      0.017,
      3,
    )
    expect(wipeoutDrop(30)).toBeCloseTo(0.0333, 4)
    expect(wipeoutDrop(20)).toBe(0.05)
  })

  it('never forces a sale without a loan', () => {
    const run = leverageRun({
      leverage: 1,
      maintenance: 0.5,
      isProtected: false,
    })
    expect(run.liquidatedAt).toBeNull()
    expect(run.finalEquity).toBeCloseTo(0.984)
  })

  it('sells after the gap, below the margin-call level', () => {
    const run = leverageRun({
      leverage: 10,
      maintenance: 0.5,
      isProtected: false,
    })
    expect(run.liquidatedAt).toBe(14)
    expect(run.isGap).toBe(true)
    expect(run.finalEquity).toBeCloseTo(0.12)
    expect(run.finalEquity).toBeLessThan(run.equityAtCall)
  })

  it('leaves a debt unless the balance is protected', () => {
    const input = { leverage: 20, maintenance: 0.5, isProtected: false }
    expect(leverageRun(input).finalEquity).toBeCloseTo(-0.76)
    expect(leverageRun({ ...input, isProtected: true }).finalEquity).toBe(0)
  })
})

describe('Kelly', () => {
  it('gives 10% for a 55% win rate at even money', () => {
    const summary = kellySummary({ winRate: 0.55, payoff: 1 })
    expect(summary.full).toBeCloseTo(0.1)
    expect(summary.halfShare).toBeCloseTo(0.75, 2)
    expect(summary.zero).toBeCloseTo(0.2, 2)
    expect(summary.shiftedFull).toBe(0)
  })

  it('peaks at Kelly and turns negative near twice Kelly', () => {
    const edge = { winRate: 0.4, payoff: 2 }
    const curve = kellyCurve(edge)
    const best = curve.reduce((top, point) =>
      Number(point.growth) > Number(top.growth) ? point : top,
    )
    expect(Number(best.fraction)).toBeCloseTo(0.1)
    expect(logGrowth(edge, 0.25)).toBeLessThan(0)
    expect(curve.some((point) => Number(point.growth) < 0)).toBe(true)
  })

  it('gives zero when the method has no edge', () => {
    const edge = { winRate: 0.3, payoff: 2 }
    expect(kellySummary(edge).full).toBe(0)
    expect(kellyCurve(edge).every((point) => Number(point.growth) <= 0)).toBe(
      true,
    )
  })
})

describe('journal', () => {
  it('summarises the sample in R', () => {
    const summary = journalSummary(JOURNAL_SAMPLE)
    expect(summary.count).toBe(10)
    expect(summary.winRate).toBe(0.4)
    expect(summary.expectancy).toBeCloseTo(0.29)
    expect(summary.worst).toBe(-1.2)
    const curve = journalCurve(JOURNAL_SAMPLE)
    expect(curve[0].total).toBe(0)
    expect(Number(curve[curve.length - 1].total)).toBeCloseTo(2.9)
  })

  it('reads typed results without sign and caps typos', () => {
    expect(parseResult('1,5')).toBe(1.5)
    expect(parseResult('-2')).toBe(2)
    expect(parseResult('')).toBeNull()
    expect(parseResult('x')).toBeNull()
    expect(parseResult('500')).toBe(JOURNAL_MAX_R)
  })

  it('adds and removes trades by id', () => {
    const added = addTrade(JOURNAL_SAMPLE, -1)
    expect(added).toHaveLength(11)
    expect(added[10]).toEqual({ id: 11, r: -1 })
    expect(removeTrade(added, 11)).toEqual(JOURNAL_SAMPLE)
  })

  it('drops whatever in storage is not a trade', () => {
    expect(sanitizeTrades([{ id: 1, r: 2 }, { id: 'x' }, null, 3])).toEqual([
      { id: 1, r: 2 },
    ])
    expect(sanitizeTrades('roto')).toEqual([])
  })
})
