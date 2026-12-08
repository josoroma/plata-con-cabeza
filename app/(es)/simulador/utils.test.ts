import { describe, expect, it } from 'vitest'

import {
  COMMISSION,
  DEFAULT_SEED,
  INITIAL_JOURNAL,
  INITIAL_MISSIONS,
  INITIAL_SESSION,
  INITIAL_TICKET,
  MARKET_IDS,
  MARKET_LENGTH,
  MARKETS,
  MISSIONS,
  QUIZ,
  SECTIONS,
  SEED_MODULUS,
  SLIPPAGE,
  START_BALANCE,
  TREND_PERIOD,
  WARMUP,
} from '@/app/(es)/simulador/constants'
import type { Session, Ticket, Trade } from '@/app/(es)/simulador/schema'
import type { SimEvent, StepResult } from '@/app/(es)/simulador/types'
import {
  accountStats,
  advance,
  appendTrades,
  buildDebrief,
  canPlaceStop,
  closeAtMarket,
  createSession,
  describeEvents,
  deskAssumptions,
  deskChartLabel,
  deskLegend,
  deskScene,
  equityOf,
  formatR,
  hasMovedAway,
  holdReturn,
  isJournal,
  isMissionLog,
  isSession,
  isTicket,
  journalReading,
  journalStatItems,
  journalStats,
  marketBars,
  marketLabel,
  missionItems,
  missionStreak,
  missionSummary,
  moveStop,
  nextSeed,
  nudgeStop,
  pickMarket,
  pickValue,
  placeOrder,
  planLevels,
  planLines,
  planNote,
  planOrder,
  positionRows,
  positionTitle,
  progressLabel,
  removeTarget,
  resetNote,
  resolveBar,
  resultCurve,
  resumeFeedback,
  sessionReturn,
  sessionSummary,
  sessionTrades,
  sizingLines,
  startFeedback,
  stopStepLabel,
  stopToEntry,
  swingDistance,
  swingLabel,
  ticketFields,
  toggleMission,
  tradeRows,
  trendAt,
  withField,
} from '@/app/(es)/simulador/utils'
import type { Bar } from '@/lib/market/types'

/** lib/format separates thousands with a no-break space. */
const NBSP = '\u00a0'

const candle = (o: number, h: number, l: number, c: number): Bar => ({
  o,
  h,
  l,
  c,
  v: 1000,
})

/** A quiet candle around `price` that touches neither stop nor target. */
const quiet = (price: number) => candle(price, price + 0.4, price - 0.4, price)

const session = (overrides: Partial<Session> = {}): Session => ({
  ...INITIAL_SESSION,
  cursor: 0,
  ...overrides,
})

const ticket = (overrides: Partial<Ticket> = {}): Ticket => ({
  ...INITIAL_TICKET,
  ...overrides,
})

/**
 * Opens the default long (stop 98, target 104, 50 shares) at 100,23. Pass at
 * least one candle after the entry, or the session ends on the fill.
 */
const openLong = (after: Bar[]): { bars: Bar[]; opened: StepResult } => {
  const bars = [quiet(100), candle(100.2, 101, 99.8, 100.8), ...after]
  return { bars, opened: placeOrder(session(), bars, ticket()) }
}

const openShort = (after: Bar[]): { bars: Bar[]; opened: StepResult } => {
  const bars = [quiet(100), candle(100.2, 100.6, 99.4, 99.6), ...after]
  return {
    bars,
    opened: placeOrder(session(), bars, ticket({ side: 'short' })),
  }
}

const positionOf = (result: StepResult) => {
  const { position } = result.session
  if (!position) throw new Error('Expected an open position')
  return position
}

const closedOf = (events: SimEvent[]) =>
  events.find((event) => event.kind === 'closed')

const textOf = (result: StepResult, bars: Bar[]) =>
  describeEvents(result.events, result.session, bars)?.text ?? ''

const trade = (overrides: Partial<Trade> = {}): Trade => ({
  id: 1,
  session: 1,
  side: 'long',
  qty: 50,
  entryIndex: 41,
  entryPrice: 100,
  exitIndex: 45,
  exitPrice: 102,
  reason: 'target',
  isGap: false,
  initialStop: 98,
  riskPct: 1,
  plannedRisk: 100,
  initialRisk: 100,
  maxRisk: 100,
  pnl: 98,
  r: 0.98,
  setup: 'tendencia',
  withTrend: true,
  balanceAfter: 10_098,
  ...overrides,
})

describe('markets', () => {
  it('draws every market at full length with coherent candles', () => {
    for (const id of MARKET_IDS)
      for (const seed of [1, 77, DEFAULT_SEED, 123_456, SEED_MODULUS - 1]) {
        const bars = marketBars(id, seed)
        expect(bars).toHaveLength(MARKET_LENGTH)
        for (const bar of bars) {
          expect(bar.h).toBeGreaterThanOrEqual(Math.max(bar.o, bar.c))
          expect(bar.l).toBeLessThanOrEqual(Math.min(bar.o, bar.c))
          expect(bar.l).toBeGreaterThan(50)
        }
      }
  })

  it('keeps each recipe at exactly the market length', () => {
    for (const id of MARKET_IDS) {
      const total = MARKETS[id].legs.reduce(
        (sum, leg) => sum + (leg.kind === 'bar' ? 1 : leg.bars),
        0,
      )
      expect(total).toBe(MARKET_LENGTH)
    }
  })

  it('gives the same candles for the same seed and others for another', () => {
    const bars = marketBars('alcista', DEFAULT_SEED)
    expect(marketBars('alcista', DEFAULT_SEED)).toEqual(bars)
    expect(bars[WARMUP - 1].c).toBe(105.6)
    expect(marketBars('alcista', DEFAULT_SEED + 1)).not.toEqual(bars)
  })

  it('gives each market the character its name promises', () => {
    for (const seed of [3, 500, DEFAULT_SEED, 77_777, nextSeed(DEFAULT_SEED)]) {
      const rise = marketBars('alcista', seed)
      const fall = marketBars('bajista', seed)
      const range = marketBars('lateral', seed)
      const fake = marketBars('ruptura-fallida', seed)
      expect(rise[MARKET_LENGTH - 1].c).toBeGreaterThan(rise[WARMUP].o * 1.1)
      expect(fall[MARKET_LENGTH - 1].c).toBeLessThan(fall[WARMUP].o * 0.9)
      expect(Math.max(...range.map((bar) => bar.h))).toBeLessThan(106)
      expect(Math.min(...range.map((bar) => bar.l))).toBeGreaterThan(94)
      // The breakout tops out above the range and the session ends far below.
      expect(
        Math.max(...fake.slice(77, 91).map((bar) => bar.h)),
      ).toBeGreaterThan(105)
      expect(fake[MARKET_LENGTH - 1].c).toBeLessThan(94)
    }
  })

  it('opens one candle far below the previous close in the gap market', () => {
    for (const seed of [3, 500, DEFAULT_SEED, 77_777, nextSeed(DEFAULT_SEED)]) {
      const bars = marketBars('caida-con-hueco', seed)
      const gaps = bars.slice(1).map((bar, index) => bar.o - bars[index].c)
      const deepest = Math.min(...gaps)
      expect(deepest).toBeLessThan(-6)
      expect(gaps.indexOf(deepest) + 1).toBeGreaterThan(WARMUP)
    }
  })

  it('chains seeds without the clock, never repeating or reaching zero', () => {
    const chain = [DEFAULT_SEED]
    for (let step = 0; step < 300; step += 1) chain.push(nextSeed(chain[step]))
    for (const seed of chain) {
      expect(Number.isInteger(seed)).toBe(true)
      expect(seed).toBeGreaterThanOrEqual(1)
      expect(seed).toBeLessThan(SEED_MODULUS)
    }
    expect(new Set(chain).size).toBe(chain.length)
    expect(nextSeed(0)).toBe(1)
    expect(nextSeed(-5)).toBe(nextSeed(5))
  })

  it('resolves a named market to itself and a surprise to any of the five', () => {
    expect(pickMarket('lateral', 9)).toBe('lateral')
    expect(pickMarket('sorpresa', 12)).toBe(pickMarket('sorpresa', 12))
    const picks = new Set<string>()
    let seed = DEFAULT_SEED
    for (let step = 0; step < 40; step += 1) {
      seed = nextSeed(seed)
      picks.add(pickMarket('sorpresa', seed))
    }
    expect([...picks].sort()).toEqual([...MARKET_IDS].sort())
  })

  it('starts a session on the last warm-up candle, flat', () => {
    const fresh = createSession({
      mode: 'sorpresa',
      seed: 12,
      number: 3,
      balance: 9500,
    })
    expect(fresh).toMatchObject({
      number: 3,
      mode: 'sorpresa',
      market: pickMarket('sorpresa', 12),
      cursor: WARMUP - 1,
      startBalance: 9500,
      balance: 9500,
      position: null,
      isFinished: false,
    })
    expect(isSession(fresh)).toBe(true)
  })

  it('hides the name of a surprise market until the session ends', () => {
    const hidden = createSession({
      mode: 'sorpresa',
      seed: 12,
      number: 1,
      balance: START_BALANCE,
    })
    expect(marketLabel(hidden)).toBe('Mercado sorpresa')
    expect(marketLabel({ ...hidden, isFinished: true })).toBe(
      MARKETS[hidden.market].name,
    )
    expect(marketLabel(INITIAL_SESSION)).toBe('Tendencia alcista')
    expect(progressLabel(INITIAL_SESSION)).toBe('Vela 40 de 160')
  })
})

describe('position size', () => {
  it('divides the risk budget by the stop distance', () => {
    const plan = planOrder(ticket(), 100, 10_000)
    expect(plan).toMatchObject({
      side: 'long',
      stop: 98,
      target: 104,
      budget: 100,
      ideal: 50,
      qty: 50,
      isCapped: false,
      value: 5000,
      risk: 100,
    })
    expect(planNote(plan, 10_000)).toBe('')
  })

  it('mirrors the levels for a short', () => {
    const plan = planOrder(ticket({ side: 'short', targetR: 1.5 }), 100, 10_000)
    expect(plan.stop).toBe(102)
    expect(plan.target).toBe(97)
    expect(plan.qty).toBe(50)
  })

  it('leaves the target out when the multiple is zero', () => {
    const plan = planOrder(ticket({ targetR: 0 }), 100, 10_000)
    expect(plan.target).toBeNull()
    expect(planLevels(plan)).toContain('sin objetivo')
    expect(planLevels(planOrder(ticket(), 100, 10_000))).toBe(
      'Stop en 98,00 y objetivo en 104,00, los dos medidos desde el último cierre, 100,00. La entrada será la apertura de la vela siguiente.',
    )
  })

  it('caps the size at what the cash can buy', () => {
    const plan = planOrder(ticket({ stopDistance: 0.5 }), 100, 10_000)
    expect(plan.ideal).toBe(200)
    expect(plan.affordable).toBe(99)
    expect(plan.qty).toBe(99)
    expect(plan.isCapped).toBe(true)
    expect(plan.risk).toBe(49.5)
    expect(planNote(plan, 10_000)).toContain('no usa apalancamiento')
  })

  it('does not lose a share to floating point', () => {
    expect(planOrder(ticket({ stopDistance: 0.2 }), 20, 10_000).ideal).toBe(500)
    expect(planOrder(ticket({ stopDistance: 0.3 }), 20, 10_000).ideal).toBe(333)
  })

  it('reports a size of zero when the budget is smaller than the distance', () => {
    const plan = planOrder(
      ticket({ riskPct: 0.25, stopDistance: 10 }),
      100,
      200,
    )
    expect(plan.qty).toBe(0)
    expect(planNote(plan, 200)).toContain('menos de una acción')
  })

  it('shows the arithmetic line by line', () => {
    const plan = planOrder(ticket(), 100, 10_000)
    const lines = sizingLines(plan, ticket(), 10_000)
    expect(lines.map((line) => line.id)).toEqual([
      'riesgo',
      'distancia',
      'tamano',
      'valor',
    ])
    expect(lines[0]).toMatchObject({
      formula: `1,00% de $10${NBSP}000,00`,
      value: '$100,00',
    })
    expect(lines[1].formula).toBe('100,00 − 98,00')
    expect(lines[2]).toMatchObject({
      formula: '$100,00 ÷ $2,00',
      value: '50 acciones',
    })
    expect(lines[3].value).toBe(`$5${NBSP}000 (50% de la cuenta)`)
    const short = planOrder(ticket({ side: 'short' }), 100, 10_000)
    expect(sizingLines(short, ticket(), 10_000)[1].formula).toBe(
      '102,00 − 100,00',
    )
  })

  it('places a swing stop just beyond the recent extreme', () => {
    const bars = [
      candle(100, 101, 97.2, 100.5),
      candle(100.5, 102.9, 99.8, 101),
      candle(101, 101.6, 100.4, 101.3),
    ]
    // Low 97,20 → distance 4,10 plus the buffer, rounded up to the step.
    expect(swingDistance(bars, 2, 'long')).toBe(4.2)
    // High 102,90 → distance 1,60 plus the buffer.
    expect(swingDistance(bars, 2, 'short')).toBe(1.7)
    expect(swingLabel('long')).toBe('Stop bajo el mínimo de 10 velas')
    expect(swingLabel('short')).toBe('Stop sobre el máximo de 10 velas')
  })

  it('keeps slider values inside their range and on clean decimals', () => {
    expect(withField(ticket(), 'stopDistance', 0.30000000000000004)).toEqual(
      ticket({ stopDistance: 0.3 }),
    )
    expect(withField(ticket(), 'riskPct', 99).riskPct).toBe(5)
    expect(withField(ticket(), 'targetR', -1).targetR).toBe(0)
    expect(withField(ticket(), 'riskPct', Number.NaN)).toEqual(ticket())
  })

  it('labels the ticket sliders and hands back their values', () => {
    const changes: [string, number][] = []
    const fields = ticketFields(ticket(), (id, value) =>
      changes.push([id, value]),
    )
    expect(fields.map((field) => field.display)).toEqual([
      '1,00%',
      '2,00',
      `2,0R`,
    ])
    expect(ticketFields(ticket({ targetR: 0 }), () => {})[2].display).toBe(
      'Sin objetivo',
    )
    fields[1].onChange([3.5])
    fields[0].onChange(2)
    expect(changes).toEqual([
      ['stopDistance', 3.5],
      ['riskPct', 2],
    ])
  })

  it('reads a toggle group value only when it is a known option', () => {
    const options = [
      { value: 'a' as const, label: 'A' },
      { value: 'b' as const, label: 'B' },
    ]
    expect(pickValue(options, ['b'])).toBe('b')
    expect(pickValue(options, ['z'])).toBeNull()
    expect(pickValue(options, [])).toBeNull()
  })
})

describe('entries', () => {
  it('fills a buy at the next open plus slippage and charges commission', () => {
    const { opened } = openLong([quiet(101)])
    expect(opened.session.cursor).toBe(1)
    expect(opened.session.balance).toBe(START_BALANCE - COMMISSION)
    expect(positionOf(opened)).toMatchObject({
      side: 'long',
      qty: 50,
      entryIndex: 1,
      entryPrice: 100.23,
      stop: 98,
      initialStop: 98,
      target: 104,
      riskPct: 1,
      plannedRisk: 100,
      initialRisk: 111.5,
      maxRisk: 111.5,
    })
    expect(opened.closed).toEqual([])
    expect(opened.events).toEqual([
      {
        kind: 'filled',
        position: positionOf(opened),
        open: 100.2,
        reference: 100,
        balance: START_BALANCE,
        isCapped: false,
      },
    ])
    expect(positionTitle(positionOf(opened))).toBe(
      'Compra de 50 acciones abierta',
    )
  })

  it('fills a short at the next open minus slippage', () => {
    const { opened } = openShort([quiet(99)])
    expect(positionOf(opened)).toMatchObject({
      side: 'short',
      entryPrice: 100.17,
      stop: 102,
      target: 96,
      initialRisk: 91.5,
    })
    expect(positionTitle(positionOf(opened))).toBe(
      'Venta en corto de 50 acciones abierta',
    )
  })

  it('marks the open position at the last close', () => {
    const { bars, opened } = openLong([quiet(101)])
    // 9 999 in cash plus 50 × (100,80 − 100,23).
    expect(equityOf(opened.session, bars)).toBe(10_027.5)
    const short = openShort([quiet(99)])
    // 9 999 plus 50 × (100,17 − 99,60).
    expect(equityOf(short.opened.session, short.bars)).toBe(10_027.5)
  })

  it('can be stopped out inside the candle it entered on', () => {
    const bars = [quiet(100), candle(100.2, 100.4, 97.6, 98), quiet(98)]
    const result = placeOrder(session(), bars, ticket())
    expect(result.session.position).toBeNull()
    expect(result.session.isFinished).toBe(false)
    expect(result.closed).toHaveLength(1)
    expect(result.closed[0]).toMatchObject({
      entryIndex: 1,
      exitIndex: 1,
      exitPrice: 97.97,
      reason: 'stop',
      isGap: false,
    })
    expect(result.events.map((event) => event.kind)).toEqual([
      'filled',
      'closed',
    ])
  })

  it('caps the size by the fill price and says why', () => {
    const { bars } = openLong([quiet(101)])
    const result = placeOrder(
      session(),
      bars,
      ticket({ stopDistance: 0.5, targetR: 0 }),
    )
    expect(positionOf(result).qty).toBe(99)
    expect(result.events[0]).toMatchObject({ kind: 'filled', isCapped: true })
    expect(textOf(result, bars)).toContain('no usa apalancamiento')
  })

  it('cancels, free of charge, when the open is already past the stop', () => {
    const bars = [quiet(100), candle(97.5, 98, 97, 97.8), quiet(98)]
    const result = placeOrder(session(), bars, ticket())
    expect(result.session.position).toBeNull()
    expect(result.session.balance).toBe(START_BALANCE)
    expect(result.session.cursor).toBe(1)
    expect(result.events).toEqual([
      { kind: 'cancelled', why: 'stop', open: 97.5 },
    ])
  })

  it('cancels when the open is already past the target', () => {
    const bars = [quiet(100), candle(104.5, 105, 104, 104.8), quiet(104)]
    const result = placeOrder(session(), bars, ticket())
    expect(result.session.balance).toBe(START_BALANCE)
    expect(result.events).toEqual([
      { kind: 'cancelled', why: 'target', open: 104.5 },
    ])
  })

  it('rejects an order of less than one share without moving the tape', () => {
    const poor = session({ balance: 200 })
    const result = placeOrder(
      poor,
      [quiet(100), quiet(100)],
      ticket({ riskPct: 0.25, stopDistance: 10 }),
    )
    expect(result.session).toBe(poor)
    expect(result.events).toEqual([{ kind: 'rejected', why: 'size' }])
  })

  it('ignores an order while a position is open or the session is over', () => {
    const { bars, opened } = openLong([quiet(101)])
    expect(placeOrder(opened.session, bars, ticket()).events).toEqual([])
    const over = session({ isFinished: true })
    expect(placeOrder(over, bars, ticket()).session).toBe(over)
    const atEnd = session({ cursor: bars.length - 1 })
    expect(placeOrder(atEnd, bars, ticket()).session).toBe(atEnd)
  })

  it('tags the entry by the side of the moving average it was taken on', () => {
    const rising = Array.from({ length: TREND_PERIOD + 3 }, (_, index) =>
      quiet(100 + index),
    )
    const at = session({ cursor: TREND_PERIOD })
    expect(trendAt(rising, TREND_PERIOD - 2)).toBeNull()
    expect(trendAt(rising, TREND_PERIOD)).toBeCloseTo(110.5, 10)
    expect(positionOf(placeOrder(at, rising, ticket())).withTrend).toBe(true)
    expect(
      positionOf(placeOrder(at, rising, ticket({ side: 'short' }))).withTrend,
    ).toBe(false)
    // Before the average exists nothing counts as with the trend.
    const early = placeOrder(session({ cursor: 2 }), rising, ticket())
    expect(positionOf(early).withTrend).toBe(false)
  })
})

describe('exits', () => {
  it('fills the stop inside a later candle, a little worse than its price', () => {
    const { bars, opened } = openLong([
      candle(100.5, 100.9, 97.5, 98.2),
      quiet(98),
    ])
    const result = advance(opened.session, bars, 1)
    expect(result.session.position).toBeNull()
    expect(result.closed[0]).toMatchObject({
      exitIndex: 2,
      exitPrice: 97.97,
      reason: 'stop',
      isGap: false,
      // 50 × (97,97 − 100,23) less two commissions.
      pnl: -115,
      r: -1.0314,
      balanceAfter: 9885,
    })
    expect(result.session.balance).toBe(9885)
  })

  it('fills the target at its exact price', () => {
    const { bars, opened } = openLong([
      candle(101, 104.6, 100.7, 104.2),
      quiet(104),
    ])
    const [done] = advance(opened.session, bars, 1).closed
    expect(done).toMatchObject({
      exitPrice: 104,
      reason: 'target',
      isGap: false,
      pnl: 186.5,
      r: 1.6726,
      balanceAfter: 10_186.5,
    })
  })

  it('counts a candle that touches both levels as a stop', () => {
    const { bars, opened } = openLong([
      candle(101, 104.5, 97.5, 100),
      quiet(100),
    ])
    expect(advance(opened.session, bars, 1).closed[0].reason).toBe('stop')
  })

  it('fills a gapped stop at the open, worse than the stop', () => {
    const { bars, opened } = openLong([candle(95, 95.6, 94.2, 94.8), quiet(95)])
    const result = advance(opened.session, bars, 1)
    const [done] = result.closed
    expect(done).toMatchObject({
      exitPrice: 94.97,
      reason: 'stop',
      isGap: true,
      pnl: -265,
      r: -2.3767,
    })
    expect(done.exitPrice).toBeLessThan(done.initialStop)
    expect(closedOf(result.events)).toMatchObject({ open: 95, stop: 98 })
  })

  it('fills a gapped target at the open, better than the target', () => {
    const { bars, opened } = openLong([
      candle(105.5, 106, 105, 105.8),
      quiet(105),
    ])
    const [done] = advance(opened.session, bars, 1).closed
    expect(done).toMatchObject({
      exitPrice: 105.5,
      reason: 'target',
      isGap: true,
      pnl: 261.5,
    })
  })

  it('treats an open exactly on the stop as an ordinary stop', () => {
    const { bars, opened } = openLong([candle(98, 98.5, 97, 97.5), quiet(98)])
    expect(advance(opened.session, bars, 1).closed[0]).toMatchObject({
      exitPrice: 97.97,
      isGap: false,
    })
  })

  it('mirrors every exit for a short', () => {
    const stopped = openShort([candle(101, 102.4, 100.8, 101.9), quiet(102)])
    expect(
      advance(stopped.opened.session, stopped.bars, 1).closed[0],
    ).toMatchObject({ exitPrice: 102.03, reason: 'stop', isGap: false })

    const gapped = openShort([candle(103.5, 104, 103, 103.8), quiet(104)])
    expect(
      advance(gapped.opened.session, gapped.bars, 1).closed[0],
    ).toMatchObject({
      exitPrice: 103.53,
      reason: 'stop',
      isGap: true,
      // 50 × (100,17 − 103,53) less two commissions.
      pnl: -170,
    })

    const paid = openShort([candle(99, 99.5, 95.5, 96.2), quiet(96)])
    expect(advance(paid.opened.session, paid.bars, 1).closed[0]).toMatchObject({
      exitPrice: 96,
      reason: 'target',
      pnl: 206.5,
    })
  })

  it('checks nothing on the entry candle against its own open', () => {
    const position = positionOf(openLong([quiet(101)]).opened)
    const gapDown = candle(95, 99, 94, 98.5)
    expect(resolveBar(position, gapDown, false)?.isGap).toBe(true)
    expect(resolveBar(position, gapDown, true)).toMatchObject({
      price: 97.97,
      isGap: false,
    })
    expect(resolveBar(position, quiet(101), false)).toBeNull()
  })

  it('stops revealing candles as soon as the position closes', () => {
    const { bars, opened } = openLong([
      quiet(101),
      candle(100.5, 100.9, 97.5, 98.2),
      quiet(98),
      quiet(98),
      quiet(98),
    ])
    const result = advance(opened.session, bars, 5)
    expect(result.session.cursor).toBe(3)
    expect(result.closed).toHaveLength(1)
    expect(result.events.map((event) => event.kind)).toEqual(['closed'])
  })

  it('reveals the candles asked for when nothing happens', () => {
    const bars = Array.from({ length: 9 }, () => quiet(100))
    const result = advance(session(), bars, 5)
    expect(result.session.cursor).toBe(5)
    expect(result.session.isFinished).toBe(false)
    expect(result.events).toEqual([{ kind: 'revealed', count: 5 }])
  })

  it('ends the session on the last candle and never reads past it', () => {
    const bars = Array.from({ length: 4 }, () => quiet(100))
    const result = advance(session(), bars, 5)
    expect(result.session.cursor).toBe(3)
    expect(result.session.isFinished).toBe(true)
    expect(result.events).toEqual([
      { kind: 'revealed', count: 3 },
      { kind: 'finished' },
    ])
    expect(advance(result.session, bars, 1).session).toBe(result.session)
    expect(advance(result.session, bars, 1).events).toEqual([])
  })

  it('closes what is still open when the candles run out', () => {
    const { bars, opened } = openLong([candle(101, 101.5, 100.6, 101.2)])
    const result = advance(opened.session, bars, 1)
    expect(result.session.isFinished).toBe(true)
    expect(result.session.position).toBeNull()
    expect(result.closed[0]).toMatchObject({
      reason: 'end',
      exitPrice: 101.17,
      // 50 × (101,17 − 100,23) less two commissions.
      pnl: 45,
    })
    // The close already says what the candle did, so no bare count first.
    expect(result.events.map((event) => event.kind)).toEqual([
      'closed',
      'finished',
    ])
    expect(textOf(result, bars)).toContain('Se acabaron las velas')
  })

  it('closes at market on the next open, slippage against', () => {
    const { bars, opened } = openLong([
      candle(101, 101.4, 100.7, 101.1),
      quiet(101),
    ])
    const result = closeAtMarket(opened.session, bars)
    expect(result.session.cursor).toBe(2)
    expect(result.closed[0]).toMatchObject({
      reason: 'manual',
      exitPrice: 100.97,
      pnl: 35,
    })
    expect(closeAtMarket(session(), bars).closed).toEqual([])
  })

  it('keeps the books: balance moves by exactly the net result', () => {
    const { bars, opened } = openLong([
      candle(101, 104.6, 100.7, 104.2),
      quiet(104),
    ])
    const { session: after, closed } = advance(opened.session, bars, 1)
    expect(after.balance).toBe(START_BALANCE + closed[0].pnl)
    expect(equityOf(after, bars)).toBe(after.balance)
  })

  it('fills a long held into the hole of the gap market at the open', () => {
    const bars = marketBars('caida-con-hueco', DEFAULT_SEED)
    const drops = bars.slice(1).map((bar, index) => bar.o - bars[index].c)
    const hole = drops.indexOf(Math.min(...drops)) + 1
    const start = createSession({
      mode: 'caida-con-hueco',
      seed: DEFAULT_SEED,
      number: 1,
      balance: START_BALANCE,
    })
    const opened = placeOrder(
      { ...start, cursor: hole - 2 },
      bars,
      ticket({ targetR: 0 }),
    )
    expect(positionOf(opened).entryIndex).toBe(hole - 1)

    const result = advance(opened.session, bars, 5)
    const [done] = result.closed
    expect(done).toMatchObject({ exitIndex: hole, reason: 'stop', isGap: true })
    expect(done.exitPrice).toBe(
      Math.round((bars[hole].o - SLIPPAGE) * 100) / 100,
    )
    expect(done.exitPrice).toBeLessThan(done.initialStop)
    expect(done.r).toBeLessThan(-1.5)
    expect(textOf(result, bars)).toContain('la apertura lo salta')
  })
})

describe('managing the stop', () => {
  it('moves the stop closer without adding risk', () => {
    const { bars, opened } = openLong([quiet(101)])
    const result = moveStop(opened.session, bars, 99)
    expect(result.session.position).toMatchObject({
      stop: 99,
      initialStop: 98,
      maxRisk: 111.5,
    })
    const [event] = result.events
    expect(event).toMatchObject({ kind: 'stop-moved', from: 98, to: 99 })
    expect(event.kind === 'stop-moved' && event.isAway).toBe(false)
    // (50 × (98,97 − 100,23) − 2) / 111,50: slippage and both commissions.
    expect(event.kind === 'stop-moved' && event.outcomeR).toBeCloseTo(-0.583, 3)
  })

  it('records the extra risk when the stop moves away', () => {
    const { bars, opened } = openLong([
      candle(100.5, 100.9, 96.9, 97.2),
      quiet(97),
    ])
    const widened = moveStop(opened.session, bars, 97)
    expect(widened.session.position).toMatchObject({
      stop: 97,
      maxRisk: 161.5,
    })
    const [event] = widened.events
    expect(event.kind === 'stop-moved' && event.isAway).toBe(true)

    const result = advance(widened.session, bars, 1)
    const [done] = result.closed
    expect(done).toMatchObject({ exitPrice: 96.97, initialRisk: 111.5 })
    expect(done.r).toBeLessThan(-1.4)
    expect(hasMovedAway(done)).toBe(true)
    expect(hasMovedAway(trade())).toBe(false)
    expect(textOf(result, bars)).toContain('al alejarlo, la pérdida pasó de 1')
  })

  it('refuses a stop on the wrong side of the last close', () => {
    const { bars, opened } = openLong([quiet(101)])
    const refused = moveStop(opened.session, bars, 100.8)
    expect(refused.session).toBe(opened.session)
    expect(refused.events).toEqual([{ kind: 'rejected', why: 'stop-side' }])
    expect(moveStop(opened.session, bars, 100.79).session.position?.stop).toBe(
      100.79,
    )
    expect(canPlaceStop(opened.session, bars, 100.79)).toBe(true)
    expect(canPlaceStop(opened.session, bars, 100.8)).toBe(false)
    expect(canPlaceStop(opened.session, bars, 98)).toBe(false)
    expect(canPlaceStop(opened.session, bars, 0)).toBe(false)
    expect(canPlaceStop(session(), bars, 99)).toBe(false)

    const short = openShort([quiet(99)])
    expect(moveStop(short.opened.session, short.bars, 99.6).events).toEqual([
      { kind: 'rejected', why: 'stop-side' },
    ])
  })

  it('nudges the stop, takes it to the entry and drops the target', () => {
    const { bars, opened } = openLong([quiet(101)])
    expect(nudgeStop(opened.session, bars, 0.25).session.position?.stop).toBe(
      98.25,
    )
    expect(nudgeStop(opened.session, bars, -0.25).session.position?.stop).toBe(
      97.75,
    )
    expect(stopToEntry(opened.session, bars).session.position?.stop).toBe(
      100.23,
    )
    expect(stopStepLabel(-1)).toBe('Bajar el stop 0,25')
    expect(stopStepLabel(1)).toBe('Subir el stop 0,25')
    const free = removeTarget(opened.session)
    expect(free.session.position?.target).toBeNull()
    expect(free.events).toEqual([{ kind: 'target-removed' }])
    expect(removeTarget(free.session).events).toEqual([])
    expect(moveStop(session(), bars, 99).events).toEqual([])
    expect(moveStop(opened.session, bars, 98).events).toEqual([])
  })

  it('shows the open position with what each level would pay', () => {
    const { bars, opened } = openLong([quiet(101)])
    const rows = positionRows(opened.session, bars)
    expect(rows.map((row) => row.value)).toEqual([
      '100,23',
      '98,00',
      '104,00',
      '100,80',
    ])
    // (50 × (97,97 − 100,23) − 2) / 111,50 and (50 × (104 − 100,23) − 2) / 111,50
    expect(rows[1].formula).toBe(`Si salta ahí: −1,03R`)
    expect(rows[2].formula).toBe(`Si llega: +1,67R`)
    expect(rows[3].formula).toBe(`1R = $111,50`)
    expect(positionRows(session(), bars)).toEqual([])
  })

  it('reports cash, position, open result and open risk', () => {
    const { bars, opened } = openLong([quiet(101)])
    const live = accountStats(opened.session, bars)
    expect(live.map((stat) => stat.id)).toEqual([
      'cuenta',
      'efectivo',
      'posicion',
      'sin-realizar',
      'riesgo-abierto',
    ])
    expect(live[0].value).toBe(`$10${NBSP}028`)
    // 9 999 − 50 × 100,23
    expect(live[1].value).toBe(`$4${NBSP}988`)
    expect(live[2].value).toBe('Compra 50')
    expect(live[3]).toMatchObject({ value: '+$29', hint: `+0,3R` })
    expect(live[4]).toMatchObject({
      value: '$112',
      hint: `1,0R si salta el stop`,
      tone: 'default',
    })

    const flat = accountStats(session(), bars)
    expect(flat[2].value).toBe('Ninguna')
    expect(flat[4].value).toBe('$0')

    const safe = stopToEntry(opened.session, bars).session
    expect(accountStats(safe, bars)[4].hint).toBe('Stop en la entrada o mejor')

    const wide = moveStop(opened.session, bars, 97).session
    expect(accountStats(wide, bars)[4].tone).toBe('bad')
  })
})

describe('journal', () => {
  it('numbers trades in order and never files the same one twice', () => {
    const { bars, opened } = openLong([
      candle(101, 104.6, 100.7, 104.2),
      quiet(104),
    ])
    const { closed } = advance(opened.session, bars, 1)
    const once = appendTrades(INITIAL_JOURNAL, closed)
    expect(once.trades.map((item) => item.id)).toEqual([1])
    expect(appendTrades(once, closed)).toBe(once)
    expect(appendTrades(INITIAL_JOURNAL, [...closed, ...closed])).toEqual(once)

    const later = { ...closed[0], entryIndex: 90, exitIndex: 95 }
    const nextSession = { ...closed[0], session: 2 }
    const twice = appendTrades(once, [later, nextSession])
    expect(twice.trades.map((item) => item.id)).toEqual([1, 2, 3])
    expect(isJournal(twice)).toBe(true)
    expect(INITIAL_JOURNAL.trades).toEqual([])
  })

  it('keeps only the trades of the session on screen', () => {
    const trades = [trade({ id: 1, session: 1 }), trade({ id: 2, session: 2 })]
    expect(sessionTrades(trades, 2).map((item) => item.id)).toEqual([2])
    expect(sessionTrades(trades, 3)).toEqual([])
  })

  it('summarises a journal worked by hand', () => {
    const stats = journalStats([
      trade({ pnl: 200, r: 2, balanceAfter: 10_200 }),
      trade({ pnl: -100, r: -1, balanceAfter: 10_100 }),
      trade({ pnl: -100, r: -1, balanceAfter: 10_000 }),
    ])
    expect(stats.count).toBe(3)
    expect(stats.wins).toBe(1)
    expect(stats.winRate).toBeCloseTo(1 / 3, 10)
    expect(stats.averageWin).toBe(2)
    expect(stats.averageLoss).toBe(-1)
    expect(stats.expectancy).toBe(0)
    expect(stats.total).toBe(0)
    expect(stats.drawdown).toBeCloseTo(10_000 / 10_200 - 1, 10)
  })

  it('returns zeros for an empty journal instead of NaN', () => {
    expect(journalStats([])).toEqual({
      count: 0,
      wins: 0,
      winRate: 0,
      averageWin: 0,
      averageLoss: 0,
      expectancy: 0,
      total: 0,
      drawdown: 0,
    })
    expect(resultCurve([])).toEqual([{ trade: 0, result: 0 }])
  })

  it('draws the running result after each closed trade', () => {
    expect(
      resultCurve([
        trade({ pnl: 200.1 }),
        trade({ pnl: -100.2 }),
        trade({ pnl: -150 }),
      ]),
    ).toEqual([
      { trade: 0, result: 0 },
      { trade: 1, result: 200.1 },
      { trade: 2, result: 99.9 },
      { trade: 3, result: -50.1 },
    ])
  })

  it('compares against buying the first candle and holding', () => {
    const bars = [
      ...Array.from({ length: WARMUP + 4 }, () => quiet(100)),
      candle(109, 110.5, 108.5, 110),
    ]
    const before = { ...INITIAL_SESSION }
    expect(holdReturn(bars, before)).toBe(0)

    // 99 shares at 100,03 after a US$1 commission, marked at 110.
    const during = { ...INITIAL_SESSION, cursor: WARMUP + 4 }
    expect(holdReturn(bars, during)).toBeCloseTo(0.098603, 6)

    // Selling at the end pays slippage and one more commission.
    const after = { ...during, isFinished: true }
    expect(holdReturn(bars, after)).toBeCloseTo(0.098206, 6)
    expect(sessionReturn(during, bars)).toBe(0)
  })

  it('lists rows newest first, formatted, with gapped stops flagged', () => {
    const rows = tradeRows([
      trade({ id: 1 }),
      trade({
        id: 2,
        side: 'short',
        reason: 'stop',
        isGap: true,
        pnl: -265,
        r: -2.3767,
        setup: 'sin-plan',
      }),
    ])
    expect(rows.map((row) => row.id)).toEqual([2, 1])
    expect(rows[0].number).toBe('2')
    expect(rows[0]).toMatchObject({
      side: 'Corto · 50',
      setup: 'Sin plan',
      pnl: '−$265,00',
      r: `−2,38R`,
      reason: 'Stop (con hueco)',
      tone: 'bad',
    })
    expect(rows[1]).toMatchObject({
      side: 'Compra · 50',
      entry: '100,00',
      exit: '102,00',
      pnl: '+$98,00',
      r: `+0,98R`,
      reason: 'Objetivo',
      tone: 'good',
    })
  })

  it('groups the journal by plan, busiest plan first', () => {
    const lines = planLines([
      trade({ setup: 'ruptura', pnl: -100, r: -1 }),
      trade({ setup: 'tendencia', pnl: 200, r: 2 }),
      trade({ setup: 'tendencia', pnl: -100, r: -1 }),
      trade({ setup: 'tendencia', pnl: 50, r: 0.5 }),
    ])
    expect(lines).toEqual([
      {
        id: 'tendencia',
        label: 'Tendencia',
        formula: '3 operaciones · 67% de aciertos',
        value: '+0,50R',
      },
      {
        id: 'ruptura',
        label: 'Ruptura',
        formula: '1 operación · 0% de aciertos',
        value: '−1,00R',
      },
    ])
    expect(planLines([])).toEqual([])
  })

  it('builds the eight headline numbers', () => {
    const items = journalStatItems(
      journalStats([trade({ pnl: 200, r: 2, balanceAfter: 10_200 })]),
      INITIAL_SESSION,
      marketBars('alcista', DEFAULT_SEED),
    )
    expect(items.map((item) => item.id)).toEqual([
      'operaciones',
      'aciertos',
      'ganancia-media',
      'perdida-media',
      'esperanza',
      'caida-maxima',
      'resultado',
      'comprar-y-mantener',
    ])
    expect(items[1].value).toBe('100%')
    expect(items[4]).toMatchObject({ value: `+2,00R`, tone: 'good' })
    expect(items[5].value).toBe('0,0%')
    expect(items[6].value).toBe('+$200')
    expect(items[7].value).toBe('0,0%')
  })

  it('warns that a short journal proves little', () => {
    expect(journalReading(journalStats([]))).toContain('Todavía no hay')
    expect(journalReading(journalStats([trade()]))).toMatch(/^Va 1 operación\./)
    expect(journalReading(journalStats([trade(), trade()]))).toMatch(
      /^Van 2 operaciones\./,
    )
    const many = Array.from({ length: 20 }, () => trade())
    expect(journalReading(journalStats(many))).toContain('En 20 operaciones')
    const losing = Array.from({ length: 20 }, () => trade({ pnl: -100, r: -1 }))
    expect(journalReading(journalStats(losing))).toContain('«Plan»')
  })

  it('writes R multiples without a negative zero', () => {
    expect(formatR(1.234)).toBe(`+1,23R`)
    expect(formatR(-0.5, 1)).toBe(`−0,5R`)
    expect(formatR(-0.001)).toBe(`0,00R`)
  })
})

describe('debrief', () => {
  const bars = marketBars('alcista', DEFAULT_SEED)
  const done: Session = {
    ...INITIAL_SESSION,
    cursor: MARKET_LENGTH - 1,
    isFinished: true,
  }

  it('says so when no trade was taken', () => {
    const debrief = buildDebrief([], done, bars)
    expect(debrief.id).toBe('sin-operaciones')
    expect(debrief.comparison).toContain(
      'comprar en la vela 41 y mantener hasta el final',
    )
    expect(debrief.comparison).toContain('Su cuenta, 0,0%.')
  })

  it('points at the single trade that made the loss', () => {
    const gapped = trade({
      reason: 'stop',
      isGap: true,
      pnl: -265,
      r: -2.38,
    })
    const alone = buildDebrief([trade({ pnl: 50, r: 0.5 }), gapped], done, bars)
    expect(alone.id).toBe('una-perdida')
    expect(alone.text).toContain('Todo lo que perdió')
    expect(alone.text).toContain('hueco')

    const widened = trade({ pnl: -240, r: -2.4, maxRisk: 240, reason: 'stop' })
    const shared = buildDebrief(
      [widened, trade({ pnl: -100, r: -1 })],
      done,
      bars,
    )
    expect(shared.id).toBe('una-perdida')
    expect(shared.text).toContain('El 71% de lo que perdió')
    expect(shared.text).toContain('alejó el stop')
  })

  it('notices risk above what the ticket said', () => {
    const debrief = buildDebrief(
      [
        trade({ pnl: -110, r: -1.1, maxRisk: 160 }),
        trade({ pnl: -103, r: -1.03 }),
      ],
      done,
      bars,
    )
    expect(debrief.id).toBe('riesgo-sobre-plan')
    expect(debrief.text).toContain('En 1 de 2 operaciones')
    expect(debrief.text).toContain('$160,00')
    expect(debrief.text).toContain('alejó el stop')

    const filledFar = buildDebrief(
      [trade({ initialRisk: 140, maxRisk: 140 }), trade()],
      done,
      bars,
    )
    expect(filledFar.id).toBe('riesgo-sobre-plan')
    expect(filledFar.text).toContain('la entrada se llenó más lejos del stop')
  })

  it('notices uneven sizing', () => {
    const debrief = buildDebrief(
      [
        trade({ riskPct: 1 }),
        trade({ riskPct: 3, plannedRisk: 300, initialRisk: 300, maxRisk: 300 }),
      ],
      done,
      bars,
    )
    expect(debrief.id).toBe('tamano-irregular')
    expect(debrief.text).toContain('entre 1,00% y 3,00%')
  })

  it('notices trades without a declared plan', () => {
    const one = buildDebrief([trade({ setup: 'sin-plan' })], done, bars)
    expect(one.id).toBe('sin-plan')
    expect(one.text).toContain('Su única operación')
    const some = buildDebrief(
      [trade({ setup: 'sin-plan' }), trade({ setup: 'sin-plan' }), trade()],
      done,
      bars,
    )
    expect(some.text).toContain('2 de sus 3 operaciones')
  })

  it('credits a loss that stayed inside the plan', () => {
    const debrief = buildDebrief(
      [trade({ pnl: -103, r: -1.03 }), trade({ pnl: -104, r: -1.04 })],
      done,
      bars,
    )
    expect(debrief.id).toBe('perdida-ordenada')
    expect(debrief.text).toContain('$207,00')
    expect(debrief.text).toContain('2,07%')
  })

  it('tempers a winning session with its sample size', () => {
    const debrief = buildDebrief(
      [trade(), trade({ pnl: -50, r: -0.5 })],
      done,
      bars,
    )
    expect(debrief.id).toBe('resultado-positivo')
    expect(debrief.text).toContain(`+0,24R`)
    expect(debrief.text).toContain('tan pocas')
  })

  it('reveals the market with the debrief', () => {
    const named = sessionSummary(done, [], bars)
    expect(named.title).toBe('Sesión terminada: Tendencia alcista')
    expect(named.reveal).toBe(MARKETS.alcista.reveal)
    const hidden = sessionSummary({ ...done, mode: 'sorpresa' }, [], bars)
    expect(hidden.title).toBe('El mercado sorpresa era: Tendencia alcista')
  })
})

describe('feedback', () => {
  it('has nothing to say when nothing happened', () => {
    expect(describeEvents([], session(), [quiet(100)])).toBeNull()
  })

  it('explains a gapped stop with the open and the fill', () => {
    const { bars, opened } = openLong([candle(95, 95.6, 94.2, 94.8), quiet(95)])
    const result = advance(opened.session, bars, 1)
    const feedback = describeEvents(result.events, result.session, bars)
    expect(feedback?.tone).toBe('bad')
    expect(feedback?.text).toContain(
      'abrió en 95,00, por debajo de su stop de 98,00',
    )
    expect(feedback?.text).toContain('se ejecutó en 94,97')
    expect(feedback?.text).toContain(`−2,38R`)
    expect(feedback?.text).toContain('la apertura lo salta')
  })

  it('attributes the extra on a clean stop to costs', () => {
    const { bars, opened } = openLong([
      candle(100.5, 100.9, 97.5, 98.2),
      quiet(98),
    ])
    const result = advance(opened.session, bars, 1)
    expect(textOf(result, bars)).toContain(
      'las dos comisiones y el deslizamiento',
    )
  })

  it('describes the fill and the risk actually taken', () => {
    const { bars, opened } = openLong([quiet(101)])
    const feedback = describeEvents(opened.events, opened.session, bars)
    expect(feedback?.tone).toBe('default')
    expect(feedback?.text).toContain(
      'Compró 50 acciones a 100,23: la vela abrió en 100,20 y el deslizamiento sumó 0,03.',
    )
    expect(feedback?.text).toContain(`1R son $111,50`)
    expect(feedback?.text).toContain('La regla pedía arriesgar $100,00')
    expect(feedback?.text).toContain('a 2,23 de la entrada')

    const short = openShort([quiet(99)])
    expect(textOf(short.opened, short.bars)).toContain(
      'Vendió en corto 50 acciones a 100,17',
    )
    expect(textOf(short.opened, short.bars)).toContain(
      'el deslizamiento restó 0,03',
    )
  })

  it('reports the open result while candles go by', () => {
    const { bars, opened } = openLong([quiet(101), quiet(101)])
    const result = advance(opened.session, bars, 1)
    // 50 × (101 − 100,23) / 111,50
    expect(textOf(result, bars)).toBe(
      `Una vela más. La posición sigue abierta y va en +0,35R.`,
    )
    const flat = advance(session(), bars, 2)
    expect(textOf(flat, bars)).toBe('2 velas más. No hay posición abierta.')
  })

  it('warns when the stop is moved away and flags refused actions', () => {
    const { bars, opened } = openLong([quiet(101)])
    const away = moveStop(opened.session, bars, 97)
    const feedback = describeEvents(away.events, away.session, bars)
    expect(feedback?.tone).toBe('bad')
    expect(feedback?.text).toContain('Alejó el stop de 98,00 a 97,00')
    expect(feedback?.text).toContain('más de lo que arriesgaba al entrar')

    const closer = moveStop(opened.session, bars, 99)
    expect(describeEvents(closer.events, closer.session, bars)?.tone).toBe(
      'default',
    )
    expect(textOf(closer, bars)).toContain('Acercó el stop a 99,00')
    // At the entry the stop still costs the slippage and both commissions.
    expect(textOf(stopToEntry(opened.session, bars), bars)).toBe(
      'Acercó el stop a 100,23. Si salta ahí, la operación termina cerca de −0,03R.',
    )
    expect(textOf(moveStop(opened.session, bars, 100.5), bars)).toBe(
      'Stop en 100,50, del lado de la ganancia. Si salta ahí, la operación termina cerca de +0,09R.',
    )

    const cancelled = placeOrder(
      session(),
      [quiet(100), candle(97.5, 98, 97, 97.8), quiet(98)],
      ticket(),
    )
    expect(
      describeEvents(cancelled.events, cancelled.session, bars)?.tone,
    ).toBe('accent')
    expect(textOf(cancelled, bars)).toContain('se canceló sin costo')

    const refused = moveStop(opened.session, bars, 101)
    expect(textOf(refused, bars)).toContain('del lado de la pérdida')
  })

  it('greets a new market and picks up a stored session', () => {
    const fresh = createSession({
      mode: 'sorpresa',
      seed: 12,
      number: 1,
      balance: START_BALANCE,
    })
    expect(startFeedback(fresh, true).text).toBe(
      `Cuenta nueva de US$10${NBSP}000 ficticios y bitácora en blanco. Mercado sorpresa: las primeras 40 velas ya están a la vista. Arme la orden abajo o pida la siguiente vela.`,
    )
    expect(startFeedback(fresh, false).text).toMatch(/^Mercado sorpresa:/)

    const { bars, opened } = openLong([quiet(101)])
    expect(resumeFeedback(fresh, bars)).toEqual(startFeedback(fresh, false))
    expect(resumeFeedback(opened.session, bars).text).toBe(
      `Sesión retomada en la vela 2 de 160. La posición sigue abierta y va en +0,26R.`,
    )
    expect(
      resumeFeedback(
        { ...INITIAL_SESSION, cursor: MARKET_LENGTH - 1, isFinished: true },
        bars,
      ).text,
    ).toContain('La sesión terminó')
  })
})

describe('chart scene', () => {
  const bars = marketBars('alcista', DEFAULT_SEED)

  it('never contains a candle after the cursor', () => {
    for (const cursor of [WARMUP - 1, 59, 120, MARKET_LENGTH - 1])
      for (const size of [40, 80, null]) {
        const scene = deskScene({
          bars,
          cursor,
          position: null,
          trades: [],
          preview: { stop: 98, target: 104 },
          size,
        })
        const shown = size === null ? cursor + 1 : Math.min(size, cursor + 1)
        expect(scene.bars).toHaveLength(shown)
        expect(scene.bars[shown - 1]).toEqual(bars[cursor])
        expect(scene.bars).toEqual(bars.slice(cursor + 1 - shown, cursor + 1))
        for (const line of scene.lines ?? [])
          expect(line.values).toHaveLength(shown)
      }
  })

  it('draws the plan while flat and the position once it is open', () => {
    const flat = deskScene({
      bars,
      cursor: 59,
      position: null,
      trades: [],
      preview: { stop: 98, target: null },
      size: 40,
    })
    expect(flat.levels?.map((level) => level.label)).toEqual(['Stop previsto'])
    expect(flat.markers).toEqual([])

    const position = {
      ...positionOf(openLong([quiet(101)]).opened),
      entryIndex: 55,
    }
    const held = deskScene({
      bars,
      cursor: 59,
      position,
      trades: [],
      preview: { stop: 1, target: 2 },
      size: 40,
    })
    expect(held.levels?.map((level) => level.label)).toEqual([
      'Entrada',
      'Stop',
      'Objetivo',
    ])
    expect(held.markers).toEqual([
      { at: 35, side: 'under', text: 'Compra', tone: 'primary' },
    ])
    // The moving average plus one short stub per level.
    expect(held.lines).toHaveLength(4)
    expect(held.lines?.[3].values.filter((value) => value !== null)).toEqual([
      104, 104,
    ])
    expect(deskLegend(held).lines?.map((line) => line.label)).toEqual([
      'Media de 20 velas',
    ])
  })

  it('marks entries and exits inside the window and drops older ones', () => {
    const scene = deskScene({
      bars,
      cursor: 59,
      position: null,
      trades: [
        trade({ entryIndex: 5, exitIndex: 10 }),
        trade({ entryIndex: 18, exitIndex: 24, side: 'short', pnl: -40 }),
        trade({ entryIndex: 41, exitIndex: 45 }),
      ],
      preview: null,
      size: 40,
    })
    expect(scene.markers).toEqual([
      { at: 4, side: 'under', text: 'Objetivo', tone: 'bear' },
      { at: 21, side: 'under', text: 'Compra', tone: 'primary' },
      { at: 25, side: 'over', text: 'Objetivo', tone: 'bull' },
    ])
    expect(scene.levels).toEqual([])
  })

  it('describes the chart in words and states its assumptions', () => {
    const scene = deskScene({
      bars,
      cursor: INITIAL_SESSION.cursor,
      position: null,
      trades: [],
      preview: null,
      size: 80,
    })
    const label = deskChartLabel(INITIAL_SESSION, bars, scene)
    expect(label).toContain('40 velas a la vista de 40 reveladas')
    expect(label).toContain('Sin posición abierta.')
    expect(deskAssumptions()).toContain('Datos de ejemplo')
    expect(deskAssumptions()).toContain(`US$10${NBSP}000 ficticios`)
    expect(deskAssumptions()).toContain('US$1 de comisión por orden')
    expect(deskAssumptions()).toContain('US$0,03 de deslizamiento por acción')
    expect(resetNote()).toContain(`US$10${NBSP}000 ficticios`)
  })
})

describe('missions', () => {
  it('counts the current run of trades at exactly 1%', () => {
    const trades = [
      trade({ riskPct: 2 }),
      trade({ riskPct: 1 }),
      trade({ riskPct: 1 }),
    ]
    expect(missionStreak('riesgo-fijo', trades)).toBe(2)
    expect(
      missionStreak('riesgo-fijo', [...trades, trade({ riskPct: 1.25 })]),
    ).toBe(0)
    expect(missionStreak('riesgo-fijo', [])).toBe(0)
  })

  it('counts runs without a widened stop and with the trend', () => {
    const trades = [
      trade({ maxRisk: 150, withTrend: false }),
      trade(),
      trade(),
      trade(),
    ]
    expect(missionStreak('stop-quieto', trades)).toBe(3)
    expect(missionStreak('con-tendencia', trades)).toBe(3)
  })

  it('counts a run of one declared plan only', () => {
    const trades = [
      trade({ setup: 'ruptura' }),
      trade({ setup: 'tendencia' }),
      trade({ setup: 'tendencia' }),
    ]
    expect(missionStreak('un-plan', trades)).toBe(2)
    expect(
      missionStreak('un-plan', [...trades, trade({ setup: 'sin-plan' })]),
    ).toBe(0)
    expect(missionStreak('sorpresa', trades)).toBe(0)
  })

  it('ticks and unticks a mission and reports progress', () => {
    const ticked = toggleMission(INITIAL_MISSIONS, 'stop-quieto')
    expect(ticked.done).toEqual(['stop-quieto'])
    expect(toggleMission(ticked, 'stop-quieto').done).toEqual([])
    expect(missionSummary(ticked)).toBe('1 de 5 misiones marcadas')

    const picked: string[] = []
    const items = missionItems(ticked, [trade(), trade()], (id) =>
      picked.push(id),
    )
    expect(items).toHaveLength(MISSIONS.length)
    expect(items.map((item) => item.isDone)).toEqual([
      false,
      true,
      false,
      false,
      false,
    ])
    expect(items[0].progress).toBe('Racha actual en la bitácora: 2 de 20.')
    expect(items[4].progress).toContain('Márquela usted')
    items[2].onToggle()
    expect(picked).toEqual(['con-tendencia'])

    const full = Array.from({ length: 20 }, () => trade())
    expect(missionItems(ticked, full, () => {})[0].progress).toContain(
      'ya la muestra cumplida',
    )
  })
})

describe('stored state', () => {
  it('accepts what the simulator itself writes', () => {
    expect(isSession(INITIAL_SESSION)).toBe(true)
    expect(isJournal(INITIAL_JOURNAL)).toBe(true)
    expect(isTicket(INITIAL_TICKET)).toBe(true)
    expect(isMissionLog(INITIAL_MISSIONS)).toBe(true)
    expect(
      isJournal({ ...INITIAL_JOURNAL, trades: [trade(), trade({ id: 2 })] }),
    ).toBe(true)
  })

  it('drops anything malformed, stale or inconsistent', () => {
    expect(isSession(null)).toBe(false)
    expect(isSession({ ...INITIAL_SESSION, version: 0 })).toBe(false)
    expect(isSession({ ...INITIAL_SESSION, cursor: MARKET_LENGTH })).toBe(false)
    expect(isSession({ ...INITIAL_SESSION, cursor: 3 })).toBe(false)
    expect(isSession({ ...INITIAL_SESSION, market: 'otro' })).toBe(false)
    expect(isSession({ ...INITIAL_SESSION, isFinished: true })).toBe(false)

    const position = positionOf(openLong([quiet(101)]).opened)
    expect(
      isSession({
        ...INITIAL_SESSION,
        cursor: 60,
        position: { ...position, entryIndex: 61 },
      }),
    ).toBe(false)
    expect(
      isSession({
        ...INITIAL_SESSION,
        cursor: 60,
        position: { ...position, entryIndex: 58 },
      }),
    ).toBe(true)

    expect(isJournal({ trades: [] })).toBe(false)
    expect(isJournal({ ...INITIAL_JOURNAL, trades: [{ id: 1 }] })).toBe(false)
    expect(isTicket({ ...INITIAL_TICKET, riskPct: 50 })).toBe(false)
    expect(isTicket({ ...INITIAL_TICKET, side: 'both' })).toBe(false)
    expect(isMissionLog({ done: 'todas' })).toBe(false)
  })
})

describe('a whole session', () => {
  it('runs every market start to finish with the books balanced', () => {
    for (const id of MARKET_IDS) {
      const bars = marketBars(id, DEFAULT_SEED)
      const order = ticket({ stopDistance: 1, targetR: 1, setup: 'tendencia' })
      let current = createSession({
        mode: id,
        seed: DEFAULT_SEED,
        number: 1,
        balance: START_BALANCE,
      })
      let journal = INITIAL_JOURNAL
      let guard = 0

      while (!current.isFinished && guard < 1000) {
        const result = current.position
          ? advance(current, bars, 1)
          : placeOrder(current, bars, order)
        current = result.session
        journal = appendTrades(journal, result.closed)
        guard += 1
      }

      expect(current.isFinished).toBe(true)
      expect(current.cursor).toBe(MARKET_LENGTH - 1)
      expect(current.position).toBeNull()
      expect(isSession(current)).toBe(true)
      expect(isJournal(journal)).toBe(true)

      const { trades } = journal
      expect(trades.length).toBeGreaterThan(3)
      expect(trades.map((item) => item.id)).toEqual(
        trades.map((_, index) => index + 1),
      )
      const total = trades.reduce((sum, item) => sum + item.pnl, 0)
      expect(current.balance).toBeCloseTo(START_BALANCE + total, 2)
      expect(journalStats(trades).total).toBeCloseTo(total, 2)
      for (const item of trades) {
        expect(item.exitIndex).toBeGreaterThanOrEqual(item.entryIndex)
        expect(item.entryIndex).toBeGreaterThan(WARMUP - 1)
      }
      expect(buildDebrief(trades, current, bars).comparison).toContain(
        'Su cuenta,',
      )
    }
  })

  it('keeps the lesson data coherent', () => {
    expect(SECTIONS.at(-1)?.id).toBe('repaso')
    expect(QUIZ).toHaveLength(5)
    for (const question of QUIZ) {
      expect(question.options).toHaveLength(4)
      expect(question.options.map((option) => option.id)).toContain(
        question.answer,
      )
    }
    expect(SLIPPAGE).toBeGreaterThan(0)
  })
})
