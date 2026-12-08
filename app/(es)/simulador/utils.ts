import {
  COMMISSION,
  DEBRIEF_BROKEN_R,
  DEBRIEF_LOSS_SHARE,
  DEBRIEF_OVER_PLAN,
  DEBRIEF_UNEVEN,
  ENTRY_MARKS,
  EXIT_MARKS,
  GAP_SUFFIX,
  MARKET_IDS,
  MARKET_LENGTH,
  MARKET_START,
  MARKETS,
  MISSION_MANUAL,
  MISSIONS,
  MOVED_AWAY,
  PRICE_TICK,
  REASON_LABELS,
  SEED_MODULUS,
  SEED_MULTIPLIER,
  SETUP_IDS,
  SETUP_LABELS,
  SIDE_LABELS,
  SLIPPAGE,
  SMALL_SAMPLE,
  START_BALANCE,
  STOP_RANGE,
  STOP_STEP,
  STORAGE_VERSION,
  SURPRISE_LABEL,
  SWING_BARS,
  SWING_BUFFER,
  TARGET_JITTER,
  TICKET_FIELDS,
  TREND_LABEL,
  TREND_PERIOD,
  WARMUP,
} from '@/app/(es)/simulador/constants'
import {
  JournalSchema,
  MissionLogSchema,
  SessionSchema,
  TicketSchema,
} from '@/app/(es)/simulador/schema'
import type {
  Journal,
  MissionLog,
  Position,
  Session,
  Ticket,
  Trade,
} from '@/app/(es)/simulador/schema'
import type {
  ClosedTrade,
  Debrief,
  Exit,
  Feedback,
  JournalStats,
  MarketId,
  MarketMode,
  Mission,
  MissionId,
  MissionItem,
  NewSession,
  OrderPlan,
  SceneInput,
  SessionSummary,
  Side,
  SimEvent,
  SizingLine,
  StepResult,
  TicketField,
  TicketFieldId,
  TradeRow,
} from '@/app/(es)/simulador/types'
import type { ChartDatum } from '@/lib/charts/types'
import type {
  ChoiceOption,
  SliderValue,
  StatItem,
  StatTone,
} from '@/lib/controls/types'
import { firstValue } from '@/lib/controls/utils'
import { maxDrawdown, mean } from '@/lib/finance/utils'
import {
  formatDollars,
  formatNumber,
  formatPercent,
  formatPrice,
  formatSignedPercent,
} from '@/lib/format/utils'
import { sma } from '@/lib/market/indicators'
import { Tape } from '@/lib/market/tape'
import type { Bar, Level, Line, Marker, Scenario } from '@/lib/market/types'
import { seeded } from '@/lib/sim/random'

/* ── small helpers ── */

/** Prices and dollars are kept to the cent so stored values stay tidy. */
export const toCents = (value: number) => Math.round(value * 100) / 100

/** +1 when a rising price helps the position, -1 when it hurts. */
export const direction = (side: Side) => (side === 'long' ? 1 : -1)

/** Rounds for display and drops the sign of a rounded zero. */
export const settle = (value: number, digits: number) => {
  const factor = 10 ** digits
  const rounded = Math.round(value * factor) / factor
  return rounded === 0 ? 0 : rounded
}

const money = (value: number) => formatDollars(settle(value, 2), 2)

const signedMoney = (value: number, digits = 2) => {
  const clean = settle(value, digits)
  return `${clean > 0 ? '+' : ''}${formatDollars(clean, digits)}`
}

const signedPercent = (value: number) => formatSignedPercent(settle(value, 3))

export const toneOf = (value: number): StatTone =>
  value > 0 ? 'good' : value < 0 ? 'bad' : 'default'

const plural = (count: number, one: string, many: string) =>
  `${formatNumber(count)} ${count === 1 ? one : many}`

const sharesOf = (count: number) => plural(count, 'acción', 'acciones')

const tradesOf = (count: number) => plural(count, 'operación', 'operaciones')

/** A result in units of the risk taken at entry: "+1,85R". */
export const formatR = (value: number, digits = 2) => {
  const clean = settle(value, digits)
  return `${clean > 0 ? '+' : ''}${formatNumber(clean, digits)}R`
}

/* ── markets ── */

const drawMarket = (id: MarketId, seed: number): Bar[] => {
  const tape = new Tape(MARKET_START, seed)
  const nudge = seeded(seed * 7919 + 13)
  for (const leg of MARKETS[id].legs) {
    if (leg.kind === 'to')
      tape.to(
        toCents(leg.target + (nudge() - 0.5) * 2 * TARGET_JITTER),
        leg.bars,
        leg.vol,
      )
    else if (leg.kind === 'chop') tape.chop(leg.bars, leg.size)
    else tape.bar(leg.spec)
  }
  return tape.bars
}

const marketCache = new Map<string, Bar[]>()

/**
 * Every candle of a market. The same id and seed always give the same bars,
 * so a stored session can be redrawn after a reload. Callers decide how many
 * of them the reader gets to see.
 */
export const marketBars = (id: MarketId, seed: number): Bar[] => {
  const key = `${id}:${seed}`
  const cached = marketCache.get(key)
  if (cached) return cached
  const bars = drawMarket(id, seed)
  marketCache.set(key, bars)
  return bars
}

/** The seed of the market that follows; never zero, never the same. */
export const nextSeed = (seed: number) => {
  const next = (Math.abs(Math.trunc(seed)) * SEED_MULTIPLIER) % SEED_MODULUS
  return next === 0 ? 1 : next
}

/** The market behind a choice; "sorpresa" draws one from the seed. */
export const pickMarket = (mode: MarketMode, seed: number): MarketId =>
  mode === 'sorpresa'
    ? MARKET_IDS[Math.floor(seeded(seed)() * MARKET_IDS.length)]
    : mode

export const createSession = ({
  mode,
  seed,
  number,
  balance,
}: NewSession): Session => ({
  version: STORAGE_VERSION,
  number,
  mode,
  market: pickMarket(mode, seed),
  seed,
  cursor: WARMUP - 1,
  startBalance: balance,
  balance,
  position: null,
  isFinished: false,
})

/* ── reading a session ── */

export const lastClose = (session: Session, bars: Bar[]) =>
  bars[session.cursor].c

export const openResult = (position: Position, price: number) =>
  toCents(
    direction(position.side) * (price - position.entryPrice) * position.qty,
  )

/** Price result of the open position if its stop fills exactly at its price. */
export const stopOutcome = (position: Position) =>
  toCents(
    direction(position.side) *
      (position.stop - position.entryPrice) *
      position.qty,
  )

/**
 * The R the journal would record if the stop fills now: an ordinary fill,
 * with slippage and both commissions, as resolveBar and closePosition do it.
 */
export const stopFillR = (position: Position) =>
  position.initialRisk > 0
    ? (stopOutcome(position) - SLIPPAGE * position.qty - 2 * COMMISSION) /
      position.initialRisk
    : 0

/** Cash plus the open position marked at the last revealed close. */
export const equityOf = (session: Session, bars: Bar[]) =>
  toCents(
    session.balance +
      (session.position
        ? openResult(session.position, lastClose(session, bars))
        : 0),
  )

/** The moving average at the cursor, from revealed candles only. */
export const trendAt = (bars: Bar[], cursor: number): number | null =>
  sma(
    bars.slice(0, cursor + 1).map((bar) => bar.c),
    TREND_PERIOD,
  )[cursor] ?? null

const isWithTrend = (side: Side, bars: Bar[], cursor: number) => {
  const average = trendAt(bars, cursor)
  if (average === null) return false
  return direction(side) * (bars[cursor].c - average) > 0
}

/* ── sizing ── */

/**
 * Lesson 10's rule: dollars at risk divided by the stop distance gives the
 * size. The account has no leverage, so cash caps the result.
 */
export const planOrder = (
  ticket: Ticket,
  reference: number,
  balance: number,
): OrderPlan => {
  const sign = direction(ticket.side)
  const distance = ticket.stopDistance
  const budget = toCents((balance * ticket.riskPct) / 100)
  const ideal = Math.max(0, Math.floor(budget / distance + 1e-9))
  const affordable = Math.max(
    0,
    Math.floor((balance - COMMISSION) / (reference + SLIPPAGE)),
  )
  const qty = Math.min(ideal, affordable)

  return {
    side: ticket.side,
    reference,
    stop: toCents(reference - sign * distance),
    target:
      ticket.targetR > 0
        ? toCents(reference + sign * distance * ticket.targetR)
        : null,
    distance,
    budget,
    ideal,
    affordable,
    qty,
    isCapped: ideal > affordable,
    value: toCents(qty * reference),
    risk: toCents(qty * distance),
  }
}

/** Stop distance that puts the stop just past the recent swing. */
export const swingDistance = (bars: Bar[], cursor: number, side: Side) => {
  const recent = bars.slice(Math.max(0, cursor - SWING_BARS + 1), cursor + 1)
  const extreme =
    side === 'long'
      ? Math.min(...recent.map((bar) => bar.l))
      : Math.max(...recent.map((bar) => bar.h))
  const raw = Math.abs(bars[cursor].c - extreme) + SWING_BUFFER
  const stepped = Math.ceil(raw / STOP_RANGE.step - 1e-9) * STOP_RANGE.step
  return toCents(Math.min(STOP_RANGE.max, Math.max(STOP_RANGE.min, stepped)))
}

/* ── fills ── */

/**
 * What one candle does to an open position. The stop is checked before the
 * target, so a candle that touches both counts as a loss: with only four
 * prices per candle nobody can tell which came first, and the simulator picks
 * the answer that does not flatter the reader.
 */
export const resolveBar = (
  position: Position,
  bar: Bar,
  isEntryBar: boolean,
): Exit | null => {
  const sign = direction(position.side)
  const { stop, target } = position
  const worst = sign > 0 ? bar.l : bar.h
  const best = sign > 0 ? bar.h : bar.l

  // The entry bar's open is the entry itself, so it cannot gap past anything.
  if (!isEntryBar) {
    if (sign * (bar.o - stop) <= 0)
      return {
        price: toCents(bar.o - sign * SLIPPAGE),
        reason: 'stop',
        isGap: bar.o !== stop,
      }
    if (target !== null && sign * (bar.o - target) >= 0)
      return { price: bar.o, reason: 'target', isGap: bar.o !== target }
  }

  if (sign * (worst - stop) <= 0)
    return {
      price: toCents(stop - sign * SLIPPAGE),
      reason: 'stop',
      isGap: false,
    }
  if (target !== null && sign * (best - target) >= 0)
    return { price: target, reason: 'target', isGap: false }

  return null
}

const closePosition = (
  session: Session,
  position: Position,
  exit: Exit,
  index: number,
) => {
  const gross =
    direction(position.side) * (exit.price - position.entryPrice) * position.qty
  const pnl = toCents(gross - 2 * COMMISSION)
  const balance = toCents(session.balance + gross - COMMISSION)
  const trade: ClosedTrade = {
    session: session.number,
    side: position.side,
    qty: position.qty,
    entryIndex: position.entryIndex,
    entryPrice: position.entryPrice,
    exitIndex: index,
    exitPrice: exit.price,
    reason: exit.reason,
    isGap: exit.isGap,
    initialStop: position.initialStop,
    riskPct: position.riskPct,
    plannedRisk: position.plannedRisk,
    initialRisk: position.initialRisk,
    maxRisk: position.maxRisk,
    pnl,
    r:
      position.initialRisk > 0
        ? Math.round((pnl / position.initialRisk) * 1e4) / 1e4
        : 0,
    setup: position.setup,
    withTrend: position.withTrend,
    balanceAfter: balance,
  }

  return {
    session: { ...session, balance, position: null },
    trade,
    stop: position.stop,
  }
}

/** Ends the session on the last candle, closing whatever is still open. */
const conclude = (
  session: Session,
  bars: Bar[],
  closed: ClosedTrade[],
  events: SimEvent[],
): StepResult => {
  const last = bars.length - 1
  if (session.isFinished || session.cursor < last)
    return { session, closed, events }
  if (!session.position)
    return {
      session: { ...session, isFinished: true },
      closed,
      events: [...events, { kind: 'finished' }],
    }

  const bar = bars[last]
  const done = closePosition(
    session,
    session.position,
    {
      price: toCents(bar.c - direction(session.position.side) * SLIPPAGE),
      reason: 'end',
      isGap: false,
    },
    last,
  )

  return {
    session: { ...done.session, isFinished: true },
    closed: [...closed, done.trade],
    events: [
      ...events,
      { kind: 'closed', trade: done.trade, open: bar.o, stop: done.stop },
      { kind: 'finished' },
    ],
  }
}

const idle = (session: Session): StepResult => ({
  session,
  closed: [],
  events: [],
})

/* ── actions ── */

/**
 * Sends the ticket as a market order: reveals the next candle and fills at
 * its open, slippage included. The same candle can then hit the stop or the
 * target. An open already past the stop or the target cancels the order.
 */
export const placeOrder = (
  session: Session,
  bars: Bar[],
  ticket: Ticket,
): StepResult => {
  if (session.position || session.isFinished) return idle(session)
  if (session.cursor >= bars.length - 1) return idle(session)

  const plan = planOrder(ticket, lastClose(session, bars), session.balance)
  if (plan.qty < 1)
    return {
      session,
      closed: [],
      events: [{ kind: 'rejected', why: 'size' }],
    }

  const index = session.cursor + 1
  const bar = bars[index]
  const sign = direction(plan.side)
  const entryPrice = toCents(bar.o + sign * SLIPPAGE)
  const revealed = { ...session, cursor: index }
  const qty = Math.min(
    plan.qty,
    Math.floor((session.balance - COMMISSION) / entryPrice),
  )
  const isPastStop = sign * (entryPrice - plan.stop) <= 0
  const isPastTarget =
    plan.target !== null && sign * (plan.target - entryPrice) <= 0

  if (isPastStop || isPastTarget || qty < 1)
    return conclude(
      revealed,
      bars,
      [],
      [
        {
          kind: 'cancelled',
          why: isPastStop ? 'stop' : isPastTarget ? 'target' : 'size',
          open: bar.o,
        },
      ],
    )

  const initialRisk = toCents(Math.abs(entryPrice - plan.stop) * qty)
  const position: Position = {
    side: plan.side,
    qty,
    entryIndex: index,
    entryPrice,
    stop: plan.stop,
    initialStop: plan.stop,
    target: plan.target,
    riskPct: ticket.riskPct,
    plannedRisk: plan.budget,
    initialRisk,
    maxRisk: initialRisk,
    setup: ticket.setup,
    withTrend: isWithTrend(plan.side, bars, session.cursor),
  }
  const opened: Session = {
    ...revealed,
    balance: toCents(session.balance - COMMISSION),
    position,
  }
  const filled: SimEvent = {
    kind: 'filled',
    position,
    open: bar.o,
    reference: plan.reference,
    balance: session.balance,
    isCapped: qty < plan.ideal,
  }
  const exit = resolveBar(position, bar, true)
  if (!exit) return conclude(opened, bars, [], [filled])

  const done = closePosition(opened, position, exit, index)
  return conclude(
    done.session,
    bars,
    [done.trade],
    [
      filled,
      { kind: 'closed', trade: done.trade, open: bar.o, stop: done.stop },
    ],
  )
}

/**
 * Reveals up to `count` candles. It stops early when a candle closes the
 * position, so the reader sees what happened before anything else moves.
 */
export const advance = (
  session: Session,
  bars: Bar[],
  count: number,
): StepResult => {
  const last = bars.length - 1
  const closed: ClosedTrade[] = []
  const events: SimEvent[] = []
  let current = session
  let steps = 0

  while (
    steps < count &&
    closed.length === 0 &&
    !current.isFinished &&
    current.cursor < last
  ) {
    const index = current.cursor + 1
    current = { ...current, cursor: index }
    steps += 1
    if (!current.position) continue
    const exit = resolveBar(current.position, bars[index], false)
    if (!exit) continue
    const done = closePosition(current, current.position, exit, index)
    current = done.session
    closed.push(done.trade)
    events.push({
      kind: 'closed',
      trade: done.trade,
      open: bars[index].o,
      stop: done.stop,
    })
  }

  const result = conclude(current, bars, closed, events)
  // A close already says what the candles did; a bare count says the rest.
  if (steps === 0 || result.closed.length > 0) return result
  return {
    ...result,
    events: [{ kind: 'revealed', count: steps }, ...result.events],
  }
}

/** Closes the position with a market order at the next candle's open. */
export const closeAtMarket = (session: Session, bars: Bar[]): StepResult => {
  const { position } = session
  if (!position || session.cursor >= bars.length - 1) return idle(session)

  const index = session.cursor + 1
  const bar = bars[index]
  const done = closePosition(
    { ...session, cursor: index },
    position,
    {
      price: toCents(bar.o - direction(position.side) * SLIPPAGE),
      reason: 'manual',
      isGap: false,
    },
    index,
  )

  return conclude(
    done.session,
    bars,
    [done.trade],
    [{ kind: 'closed', trade: done.trade, open: bar.o, stop: done.stop }],
  )
}

/** Whether a stop at `price` would sit on the losing side of the last close. */
export const canPlaceStop = (session: Session, bars: Bar[], price: number) => {
  const { position } = session
  if (!position) return false
  const stop = toCents(price)
  const room = direction(position.side) * (lastClose(session, bars) - stop)
  return stop > 0 && room >= PRICE_TICK - 1e-9 && stop !== position.stop
}

/**
 * Puts the stop at `price`. It has to stay on the losing side of the last
 * close; moving it away from the price is allowed and recorded, because that
 * is the mistake the journal is meant to show.
 */
export const moveStop = (
  session: Session,
  bars: Bar[],
  price: number,
): StepResult => {
  const { position } = session
  if (!position) return idle(session)

  const sign = direction(position.side)
  const stop = toCents(price)
  if (stop === position.stop) return idle(session)
  if (!canPlaceStop(session, bars, stop))
    return {
      session,
      closed: [],
      events: [{ kind: 'rejected', why: 'stop-side' }],
    }

  const risk = toCents(
    Math.max(0, sign * (position.entryPrice - stop)) * position.qty,
  )
  const moved: Position = {
    ...position,
    stop,
    maxRisk: Math.max(position.maxRisk, risk),
  }

  return {
    session: { ...session, position: moved },
    closed: [],
    events: [
      {
        kind: 'stop-moved',
        from: position.stop,
        to: stop,
        isAway: sign * (stop - position.stop) < 0,
        outcomeR: stopFillR(moved),
      },
    ],
  }
}

/** Moves the stop by `delta` price units (negative lowers it). */
export const nudgeStop = (
  session: Session,
  bars: Bar[],
  delta: number,
): StepResult =>
  session.position
    ? moveStop(session, bars, session.position.stop + delta)
    : idle(session)

export const stopToEntry = (session: Session, bars: Bar[]): StepResult =>
  session.position
    ? moveStop(session, bars, session.position.entryPrice)
    : idle(session)

export const removeTarget = (session: Session): StepResult =>
  session.position && session.position.target !== null
    ? {
        session: {
          ...session,
          position: { ...session.position, target: null },
        },
        closed: [],
        events: [{ kind: 'target-removed' }],
      }
    : idle(session)

/* ── the journal ── */

/**
 * Adds freshly closed trades to the journal, numbering them in order. A trade
 * already there (same session, same entry candle) is not added twice.
 */
export const appendTrades = (
  journal: Journal,
  closed: ClosedTrade[],
): Journal => {
  const fresh = closed.filter(
    (trade, index) =>
      !journal.trades.some(
        (kept) =>
          kept.session === trade.session &&
          kept.entryIndex === trade.entryIndex,
      ) &&
      closed.findIndex(
        (other) =>
          other.session === trade.session &&
          other.entryIndex === trade.entryIndex,
      ) === index,
  )
  if (fresh.length === 0) return journal

  return {
    ...journal,
    trades: [
      ...journal.trades,
      ...fresh.map((trade, offset) => ({
        ...trade,
        id: journal.trades.length + offset + 1,
      })),
    ],
  }
}

export const sessionTrades = (trades: Trade[], number: number) =>
  trades.filter((trade) => trade.session === number)

export const hasMovedAway = (trade: Pick<Trade, 'maxRisk' | 'initialRisk'>) =>
  trade.maxRisk > trade.initialRisk * MOVED_AWAY

/** Balance after each closed trade, starting from the opening balance. */
export const balancePath = (trades: Trade[]) => [
  START_BALANCE,
  ...trades.map((trade) => trade.balanceAfter),
]

export const journalStats = (trades: Trade[]): JournalStats => {
  const wins = trades.filter((trade) => trade.pnl > 0)
  const losses = trades.filter((trade) => trade.pnl <= 0)

  return {
    count: trades.length,
    wins: wins.length,
    winRate: trades.length ? wins.length / trades.length : 0,
    averageWin: mean(wins.map((trade) => trade.r)),
    averageLoss: mean(losses.map((trade) => trade.r)),
    expectancy: mean(trades.map((trade) => trade.r)),
    total: toCents(trades.reduce((sum, trade) => sum + trade.pnl, 0)),
    drawdown: maxDrawdown(balancePath(trades)).depth,
  }
}

/**
 * Dollars won or lost since the account opened, after each closed trade. The
 * balance itself would sit near the top of an axis that starts at zero.
 */
export const resultCurve = (trades: Trade[]): ChartDatum[] =>
  trades.reduce<ChartDatum[]>(
    (points, trade, index) => [
      ...points,
      {
        trade: index + 1,
        result: toCents(Number(points[index].result) + trade.pnl),
      },
    ],
    [{ trade: 0, result: 0 }],
  )

/**
 * What buying the first tradable candle and holding would have returned so
 * far, paying the same commission and slippage as any other order.
 */
export const holdReturn = (bars: Bar[], session: Session) => {
  if (session.cursor < WARMUP) return 0
  const entry = bars[WARMUP].o + SLIPPAGE
  const qty = Math.floor((session.startBalance - COMMISSION) / entry)
  if (qty < 1) return 0
  const exitCost = session.isFinished ? qty * SLIPPAGE + COMMISSION : 0
  const value =
    session.startBalance -
    COMMISSION +
    qty * (lastClose(session, bars) - entry) -
    exitCost
  return value / session.startBalance - 1
}

export const sessionReturn = (session: Session, bars: Bar[]) =>
  session.startBalance > 0
    ? equityOf(session, bars) / session.startBalance - 1
    : 0

const tradeReason = (trade: Trade) =>
  `${REASON_LABELS[trade.reason]}${
    trade.isGap && trade.reason === 'stop' ? GAP_SUFFIX : ''
  }`

/** Journal rows, newest first, already formatted. */
export const tradeRows = (trades: Trade[]): TradeRow[] =>
  [...trades].reverse().map((trade) => ({
    id: trade.id,
    number: formatNumber(trade.id),
    session: formatNumber(trade.session),
    side: `${SIDE_LABELS[trade.side]} · ${formatNumber(trade.qty)}`,
    setup: SETUP_LABELS[trade.setup],
    entry: formatPrice(trade.entryPrice),
    exit: formatPrice(trade.exitPrice),
    pnl: signedMoney(trade.pnl),
    r: formatR(trade.r),
    reason: tradeReason(trade),
    tone: toneOf(trade.pnl),
  }))

/**
 * The journal grouped by the plan marked on each order, busiest plan first:
 * how many trades, how often they won and what they left on average.
 */
export const planLines = (trades: Trade[]): SizingLine[] =>
  SETUP_IDS.map((setup) => ({
    setup,
    group: trades.filter((trade) => trade.setup === setup),
  }))
    .filter(({ group }) => group.length > 0)
    .sort((a, b) => b.group.length - a.group.length)
    .map(({ setup, group }) => ({
      id: setup,
      label: SETUP_LABELS[setup],
      formula: `${tradesOf(group.length)} · ${formatPercent(
        group.filter((trade) => trade.pnl > 0).length / group.length,
        0,
      )} de aciertos`,
      value: formatR(mean(group.map((trade) => trade.r))),
    }))

export const journalStatItems = (
  stats: JournalStats,
  session: Session,
  bars: Bar[],
): StatItem[] => [
  {
    id: 'operaciones',
    label: 'Operaciones',
    value: formatNumber(stats.count),
    hint: `${formatNumber(stats.wins)} con ganancia`,
  },
  {
    id: 'aciertos',
    label: 'Aciertos',
    value: formatPercent(stats.winRate, 0),
    hint: 'De las operaciones cerradas',
  },
  {
    id: 'ganancia-media',
    label: 'Ganancia media',
    value: formatR(stats.averageWin),
    tone: stats.averageWin > 0 ? 'good' : 'default',
    hint: 'De las que ganaron',
  },
  {
    id: 'perdida-media',
    label: 'Pérdida media',
    value: formatR(stats.averageLoss),
    tone: stats.averageLoss < 0 ? 'bad' : 'default',
    hint: 'De las que perdieron',
  },
  {
    id: 'esperanza',
    label: 'Esperanza',
    value: formatR(stats.expectancy),
    tone: toneOf(settle(stats.expectancy, 2)),
    hint: 'Promedio por operación',
  },
  {
    id: 'caida-maxima',
    label: 'Caída máxima',
    value: formatPercent(settle(stats.drawdown, 3)),
    tone: stats.drawdown < 0 ? 'bad' : 'default',
    hint: 'Del saldo, entre operaciones',
  },
  {
    id: 'resultado',
    label: 'Resultado',
    value: signedMoney(stats.total, 0),
    tone: toneOf(settle(stats.total, 0)),
    hint: `${signedPercent(stats.total / START_BALANCE)} sobre ${formatDollars(START_BALANCE)}`,
  },
  {
    id: 'comprar-y-mantener',
    label: 'Comprar y mantener',
    value: signedPercent(holdReturn(bars, session)),
    hint: `Esta sesión. Su cuenta: ${signedPercent(sessionReturn(session, bars))}`,
  },
]

export const journalReading = (stats: JournalStats) => {
  if (stats.count === 0)
    return 'Todavía no hay operaciones cerradas. La curva y la tabla se llenan con la primera salida.'
  if (stats.count < SMALL_SAMPLE)
    return `${stats.count === 1 ? 'Va' : 'Van'} ${tradesOf(stats.count)}. Hasta juntar unas ${formatNumber(SMALL_SAMPLE)} con la misma regla, cada resultado nuevo mueve mucho la esperanza.`
  if (stats.expectancy > 0)
    return `En ${tradesOf(stats.count)} ganó ${formatR(stats.expectancy)} en promedio por cada una, con ${formatPercent(stats.winRate, 0)} de aciertos. Ese número describe estas velas de ejemplo y esta manera de operarlas.`
  return `En ${tradesOf(stats.count)} el promedio por operación fue ${formatR(stats.expectancy)}, con ${formatPercent(stats.winRate, 0)} de aciertos. La columna «Plan» muestra en cuáles entradas se fue la mayor parte.`
}

export const curveLabel = (stats: JournalStats) =>
  `Resultado acumulado de la cuenta, en dólares y partiendo de cero, después de cada operación cerrada: ${tradesOf(stats.count)} hasta ahora.`

/* ── the debrief ── */

const worstCause = (trade: Trade) => {
  if (trade.isGap && trade.reason === 'stop')
    return 'la vela abrió con un hueco más allá del stop'
  if (hasMovedAway(trade)) return 'usted alejó el stop con la operación abierta'
  return 'la salida quedó lejos del stop con que entró'
}

const overCause = (trade: Trade) =>
  hasMovedAway(trade)
    ? 'porque alejó el stop con la operación abierta'
    : 'porque la entrada se llenó más lejos del stop que el último cierre'

const debriefBody = (
  trades: Trade[],
  startBalance: number,
): Pick<Debrief, 'id' | 'text'> => {
  const count = trades.length
  if (count === 0)
    return {
      id: 'sin-operaciones',
      text: 'No abrió ninguna operación en esta sesión y su cuenta quedó igual.',
    }

  const net = trades.reduce((sum, trade) => sum + trade.pnl, 0)
  const losses = trades.filter((trade) => trade.pnl < 0)
  const grossLoss = -losses.reduce((sum, trade) => sum + trade.pnl, 0)
  const worst = trades.reduce((low, trade) =>
    trade.pnl < low.pnl ? trade : low,
  )
  const share = grossLoss > 0 ? -worst.pnl / grossLoss : 0

  if (net < 0 && share >= DEBRIEF_LOSS_SHARE && worst.r <= DEBRIEF_BROKEN_R)
    return {
      id: 'una-perdida',
      text: `${
        share > 0.995
          ? 'Todo lo que perdió'
          : `El ${formatPercent(share, 0)} de lo que perdió`
      } en esta sesión salió de una sola operación, que terminó en ${formatR(worst.r)} porque ${worstCause(worst)}.`,
    }

  const over = trades.filter(
    (trade) => trade.maxRisk > trade.plannedRisk * DEBRIEF_OVER_PLAN,
  )
  if (over.length > 0) {
    const largest = over.reduce((top, trade) =>
      trade.maxRisk > top.maxRisk ? trade : top,
    )
    return {
      id: 'riesgo-sobre-plan',
      text: `En ${formatNumber(over.length)} de ${tradesOf(count)} tuvo en juego más de lo que marcó en la orden. En la mayor fueron ${money(largest.maxRisk)} cuando el plan decía ${money(largest.plannedRisk)}, ${overCause(largest)}.`,
    }
  }

  const risks = trades.map((trade) => trade.riskPct)
  const lowest = Math.min(...risks)
  const highest = Math.max(...risks)
  if (highest >= lowest * DEBRIEF_UNEVEN)
    return {
      id: 'tamano-irregular',
      text: `Arriesgó entre ${formatPercent(lowest / 100, 2)} y ${formatPercent(highest / 100, 2)} por operación. Con tamaños tan distintos, el resultado de la sesión depende de cuáles operaciones le tocaron grandes.`,
    }

  const unplanned = trades.filter((trade) => trade.setup === 'sin-plan').length
  if (unplanned * 2 >= count)
    return {
      id: 'sin-plan',
      text: `${
        count === 1
          ? 'Su única operación salió'
          : `${formatNumber(unplanned)} de sus ${tradesOf(count)} salieron`
      } sin un plan marcado en la orden. Sin esa etiqueta, la bitácora no puede decirle qué clase de entrada repetir.`,
    }

  if (net < 0)
    return {
      id: 'perdida-ordenada',
      text: `Perdió ${money(-net)} en ${tradesOf(count)} y la peor terminó en ${formatR(worst.r)}. El tamaño hizo su trabajo: la sesión se llevó ${formatPercent(-net / startBalance, 2)} de la cuenta.`,
    }

  return {
    id: 'resultado-positivo',
    text: `Cerró ${tradesOf(count)} con una esperanza de ${formatR(mean(trades.map((trade) => trade.r)))} por operación. ${
      count < SMALL_SAMPLE
        ? 'Con tan pocas todavía no se distingue un método de una buena racha.'
        : 'Compare ese número con el de otras sesiones antes de darle peso.'
    }`,
  }
}

/** One sentence about the session, chosen from what its trades show. */
export const buildDebrief = (
  trades: Trade[],
  session: Session,
  bars: Bar[],
): Debrief => ({
  ...debriefBody(trades, session.startBalance),
  comparison: `En las mismas velas, comprar en la vela ${formatNumber(WARMUP + 1)} y mantener hasta el final dio ${signedPercent(holdReturn(bars, session))}. Su cuenta, ${signedPercent(sessionReturn(session, bars))}.`,
})

export const sessionSummary = (
  session: Session,
  trades: Trade[],
  bars: Bar[],
): SessionSummary => ({
  title:
    session.mode === 'sorpresa'
      ? `El mercado sorpresa era: ${MARKETS[session.market].name}`
      : `Sesión terminada: ${MARKETS[session.market].name}`,
  reveal: MARKETS[session.market].reveal,
  debrief: buildDebrief(trades, session, bars),
})

/* ── feedback ── */

const beyondStop = (side: Side) =>
  side === 'long' ? 'por debajo de' : 'por encima de'

const resultText = (trade: ClosedTrade) =>
  `Resultado: ${signedMoney(trade.pnl)} (${formatR(trade.r)}).`

const describeClose = (
  event: Extract<SimEvent, { kind: 'closed' }>,
): string => {
  const { trade, open, stop } = event
  const exit = formatPrice(trade.exitPrice)

  if (trade.reason === 'stop' && trade.isGap)
    return `La vela abrió en ${formatPrice(open)}, ${beyondStop(trade.side)} su stop de ${formatPrice(stop)}, y el stop se ejecutó en ${exit}. ${resultText(trade)} Un stop limita la pérdida mientras el precio pase por él. Cuando la apertura lo salta, la orden se llena al primer precio que haya.`
  if (trade.reason === 'stop') {
    const base = `El precio tocó su stop en ${formatPrice(stop)} y la orden se ejecutó en ${exit}. ${resultText(trade)}`
    const isWider = direction(trade.side) * (stop - trade.initialStop) < 0
    if (trade.r < -1 && isWider)
      return `${base} El stop ya no estaba donde lo puso al entrar: al alejarlo, la pérdida pasó de 1R.`
    if (trade.r < -1)
      return `${base} Lo que pasa de −1R son las dos comisiones y el deslizamiento.`
    return base
  }
  if (trade.reason === 'target' && trade.isGap)
    return `La vela abrió en ${formatPrice(open)}, más allá del objetivo, y la orden se llenó en la apertura, a mejor precio del previsto. ${resultText(trade)}`
  if (trade.reason === 'target')
    return `El precio llegó al objetivo y la orden se ejecutó en ${exit}. ${resultText(trade)}`
  if (trade.reason === 'manual')
    return `Cerró a mercado en ${exit}: la vela abrió en ${formatPrice(open)} y el deslizamiento se llevó US${formatDollars(SLIPPAGE, 2)} por acción. ${resultText(trade)}`
  return `Se acabaron las velas y la posición se cerró junto al último cierre, en ${exit}. ${resultText(trade)}`
}

const describeFill = (event: Extract<SimEvent, { kind: 'filled' }>) => {
  const { position, open, reference, balance, isCapped } = event
  const verb = position.side === 'long' ? 'Compró' : 'Vendió en corto'
  const drift = position.side === 'long' ? 'sumó' : 'restó'
  const share = balance > 0 ? position.initialRisk / balance : 0
  const isOffPlan =
    Math.abs(position.initialRisk - position.plannedRisk) >
    position.plannedRisk * 0.05
  const lead = `${verb} ${sharesOf(position.qty)} a ${formatPrice(position.entryPrice)}: la vela abrió en ${formatPrice(open)} y el deslizamiento ${drift} ${formatPrice(SLIPPAGE)}. En esta operación 1R son ${money(position.initialRisk)}, ${formatPercent(share, 2)} de la cuenta.`

  if (isCapped)
    return `${lead} El efectivo no alcanzó para todas las acciones que pedía la regla, y la cuenta no usa apalancamiento.`
  if (isOffPlan)
    return `${lead} La regla pedía arriesgar ${money(position.plannedRisk)}: el stop quedó a ${formatPrice(Math.abs(reference - position.stop))} del último cierre y a ${formatPrice(Math.abs(position.entryPrice - position.stop))} de la entrada.`
  return lead
}

const describeStopMove = (event: Extract<SimEvent, { kind: 'stop-moved' }>) => {
  const outcome = `Si salta ahí, la operación termina cerca de ${formatR(event.outcomeR)}`
  if (event.outcomeR >= 0)
    return `Stop en ${formatPrice(event.to)}, del lado de la ganancia. ${outcome}.`
  if (event.isAway)
    return `Alejó el stop de ${formatPrice(event.from)} a ${formatPrice(event.to)}. ${outcome}${
      event.outcomeR < -1 ? ', más de lo que arriesgaba al entrar' : ''
    }.`
  return `Acercó el stop a ${formatPrice(event.to)}. ${outcome}.`
}

const openStatus = (session: Session, bars: Bar[]) => {
  const { position } = session
  if (!position) return 'No hay posición abierta.'
  const open = openResult(position, lastClose(session, bars))
  return `La posición sigue abierta y va en ${formatR(
    position.initialRisk > 0 ? open / position.initialRisk : 0,
  )}.`
}

const describeReveal = (count: number, session: Session, bars: Bar[]) =>
  `${count === 1 ? 'Una vela más.' : `${formatNumber(count)} velas más.`} ${openStatus(session, bars)}`

const describeEvent = (event: SimEvent, session: Session, bars: Bar[]) => {
  switch (event.kind) {
    case 'revealed':
      return describeReveal(event.count, session, bars)
    case 'filled':
      return describeFill(event)
    case 'closed':
      return describeClose(event)
    case 'stop-moved':
      return describeStopMove(event)
    case 'target-removed':
      return 'Quitó el objetivo. La salida queda a cargo del stop o de un cierre a mercado.'
    case 'finished':
      return 'La sesión terminó: abajo está el resumen.'
    case 'rejected':
      return event.why === 'size'
        ? 'Con ese riesgo y esa distancia al stop el tamaño da menos de una acción, así que no hay orden que enviar.'
        : 'El stop tiene que quedar del lado de la pérdida respecto al último cierre. Ese movimiento no se aplicó.'
    case 'cancelled':
      if (event.why === 'stop')
        return `La vela abrió en ${formatPrice(event.open)}, más allá del stop previsto, y la orden se canceló sin costo. Con esa apertura la idea ya estaba descartada antes de entrar.`
      if (event.why === 'target')
        return `La vela abrió en ${formatPrice(event.open)}, más allá del objetivo previsto, y la orden se canceló sin costo: ya no quedaba recorrido.`
      return `La vela abrió en ${formatPrice(event.open)} y el efectivo no alcanzó para una sola acción. La orden se canceló sin costo.`
  }
}

export const eventTone = (events: SimEvent[]): StatTone => {
  const closed = events.find((event) => event.kind === 'closed')
  if (closed?.kind === 'closed') return toneOf(closed.trade.pnl)
  if (events.some((event) => event.kind === 'stop-moved' && event.isAway))
    return 'bad'
  if (
    events.some(
      (event) => event.kind === 'cancelled' || event.kind === 'rejected',
    )
  )
    return 'accent'
  return 'default'
}

/** Says, in order, what the last action did. Null when nothing happened. */
export const describeEvents = (
  events: SimEvent[],
  session: Session,
  bars: Bar[],
): Feedback | null =>
  events.length === 0
    ? null
    : {
        tone: eventTone(events),
        text: events
          .map((event) => describeEvent(event, session, bars))
          .join(' '),
      }

/** The message for a market just loaded, on a new account or the same one. */
export const startFeedback = (
  session: Session,
  isNewAccount: boolean,
): Feedback => ({
  tone: 'default',
  text: `${
    isNewAccount
      ? `Cuenta nueva de US${formatDollars(session.startBalance)} ficticios y bitácora en blanco. `
      : ''
  }${marketLabel(session)}: las primeras ${formatNumber(WARMUP)} velas ya están a la vista. Arme la orden abajo o pida la siguiente vela.`,
})

/** What the desk says before the reader does anything on this visit. */
export const resumeFeedback = (session: Session, bars: Bar[]): Feedback => {
  if (session.isFinished)
    return {
      tone: 'default',
      text: 'La sesión terminó. Abajo está el resumen, y arriba puede cargar otro mercado.',
    }
  if (session.cursor === WARMUP - 1 && !session.position)
    return startFeedback(session, false)
  return {
    tone: 'default',
    text: `Sesión retomada en la vela ${formatNumber(session.cursor + 1)} de ${formatNumber(MARKET_LENGTH)}. ${openStatus(session, bars)}`,
  }
}

/* ── the desk ── */

export const marketLabel = (session: Session) =>
  session.mode === 'sorpresa' && !session.isFinished
    ? SURPRISE_LABEL
    : MARKETS[session.market].name

export const progressLabel = (session: Session) =>
  `Vela ${formatNumber(session.cursor + 1)} de ${formatNumber(MARKET_LENGTH)}`

/** The assumptions printed under the simulator, from the same constants. */
export const deskAssumptions = () =>
  `Datos de ejemplo: cinco mercados dibujados para practicar, no la historia de ningún precio real. La cuenta es plata de mentira, US${formatDollars(START_BALANCE)} ficticios. Los costos son supuestos del simulador: US${formatDollars(COMMISSION)} de comisión por orden y US${formatDollars(SLIPPAGE, 2)} de deslizamiento por acción en las entradas, los stops y los cierres a mercado. La sesión y la bitácora se guardan solo en este navegador.`

/** What "Empezar de nuevo" erases, said before it happens. */
export const resetNote = () =>
  `Esto borra la sesión y la bitácora, y deja la cuenta otra vez en US${formatDollars(START_BALANCE)} ficticios. Las misiones marcadas no cambian.`

const tradeMarkers = (trade: Trade, from: number): Marker[] => [
  {
    at: trade.entryIndex - from,
    side: trade.side === 'long' ? 'under' : 'over',
    text: ENTRY_MARKS[trade.side],
    tone: 'primary',
  },
  {
    at: trade.exitIndex - from,
    side: trade.side === 'long' ? 'over' : 'under',
    text: EXIT_MARKS[trade.reason],
    tone: trade.pnl > 0 ? 'bull' : 'bear',
  },
]

const positionLevels = (position: Position): Level[] => [
  { price: position.entryPrice, label: 'Entrada', tone: 'primary' },
  { price: position.stop, label: 'Stop', tone: 'bear', dashed: true },
  ...(position.target === null
    ? []
    : [
        {
          price: position.target,
          label: 'Objetivo',
          tone: 'bull',
          dashed: true,
        } satisfies Level,
      ]),
]

const previewLevels = (
  preview: NonNullable<SceneInput['preview']>,
): Level[] => [
  { price: preview.stop, label: 'Stop previsto', tone: 'bear', dashed: true },
  ...(preview.target === null
    ? []
    : [
        {
          price: preview.target,
          label: 'Objetivo previsto',
          tone: 'bull',
          dashed: true,
        } satisfies Level,
      ]),
]

/**
 * The chart scales itself to its series and ignores price levels, so a far
 * target would fall off the top. A two-candle stub of line on each level,
 * drawn over the level itself, keeps it inside the frame.
 */
export const levelAnchors = (levels: Level[], length: number): Line[] =>
  levels.map((level) => ({
    label: level.label ?? '',
    tone: level.tone ?? 'neutral',
    dashed: level.dashed,
    values: Array.from({ length }, (_, index) =>
      index >= length - 2 ? level.price : null,
    ),
  }))

/**
 * The chart for the candles revealed so far, and nothing after them: the
 * future is cut off here, before anything reaches the screen.
 */
export const deskScene = ({
  bars,
  cursor,
  position,
  trades,
  preview,
  size,
}: SceneInput): Scenario => {
  const from = size === null ? 0 : Math.max(0, cursor + 1 - size)
  const seen = bars.slice(0, cursor + 1)
  const visible = seen.slice(from)
  const levels = position
    ? positionLevels(position)
    : preview
      ? previewLevels(preview)
      : []
  const openMarker: Marker[] = position
    ? [
        {
          at: position.entryIndex - from,
          side: position.side === 'long' ? 'under' : 'over',
          text: ENTRY_MARKS[position.side],
          tone: 'primary',
        },
      ]
    : []

  return {
    bars: visible,
    lines: [
      {
        label: TREND_LABEL,
        tone: 'alt',
        values: sma(
          seen.map((bar) => bar.c),
          TREND_PERIOD,
        ).slice(from),
      },
      ...levelAnchors(levels, visible.length),
    ],
    levels,
    markers: [
      ...trades.flatMap((trade) => tradeMarkers(trade, from)),
      ...openMarker,
    ].filter((marker) => marker.at >= 0),
  }
}

/**
 * The desk's chart for a session: the ticket's planned levels while flat, the
 * position's levels once it is open, nothing planned once the session ends.
 */
export const sessionScene = (
  session: Session,
  ticket: Ticket,
  trades: Trade[],
  size: number | null,
): Scenario => {
  const bars = marketBars(session.market, session.seed)
  const isFlat = !session.position && !session.isFinished
  const plan = planOrder(ticket, lastClose(session, bars), session.balance)
  return deskScene({
    bars,
    cursor: session.cursor,
    position: session.position,
    trades,
    preview: isFlat ? { stop: plan.stop, target: plan.target } : null,
    size,
  })
}

/** The legend lists the moving average only; level stubs are not indicators. */
export const deskLegend = (scene: Scenario): Scenario => ({
  bars: [],
  lines: (scene.lines ?? []).slice(0, 1),
})

export const deskChartLabel = (
  session: Session,
  bars: Bar[],
  scene: Scenario,
) => {
  const { position } = session
  const holding = position
    ? ` Posición abierta: ${SIDE_LABELS[position.side].toLowerCase()} de ${sharesOf(position.qty)} con entrada en ${formatPrice(position.entryPrice)} y stop en ${formatPrice(position.stop)}.`
    : ' Sin posición abierta.'
  return `Gráfico de velas de un mercado de ejemplo, con la media de ${formatNumber(TREND_PERIOD)} velas. ${formatNumber(scene.bars.length)} velas a la vista de ${formatNumber(session.cursor + 1)} reveladas; último cierre en ${formatPrice(lastClose(session, bars))}.${holding}`
}

export const accountStats = (session: Session, bars: Bar[]): StatItem[] => {
  const { position } = session
  const equity = equityOf(session, bars)
  const open = position ? openResult(position, lastClose(session, bars)) : 0
  const tied = position ? position.qty * position.entryPrice : 0
  const atRisk = position ? Math.max(0, -stopOutcome(position)) : 0
  const unit = position && position.initialRisk > 0 ? position.initialRisk : 1

  return [
    {
      id: 'cuenta',
      label: 'Valor de la cuenta',
      value: formatDollars(equity),
      hint: `${signedPercent(equity / START_BALANCE - 1)} desde ${formatDollars(START_BALANCE)} ficticios`,
      tone: toneOf(settle(equity - START_BALANCE, 0)),
    },
    {
      id: 'efectivo',
      label: 'Efectivo libre',
      value: formatDollars(session.balance - tied),
      hint: position ? 'El resto respalda la posición' : 'Nada en el mercado',
    },
    {
      id: 'posicion',
      label: 'Posición',
      value: position
        ? `${SIDE_LABELS[position.side]} ${formatNumber(position.qty)}`
        : 'Ninguna',
      hint: position
        ? `Entrada en ${formatPrice(position.entryPrice)}`
        : 'Sin acciones',
    },
    {
      id: 'sin-realizar',
      label: 'Resultado sin realizar',
      value: position ? signedMoney(open, 0) : formatDollars(0),
      hint: position ? formatR(open / unit, 1) : 'Sin posición',
      tone: toneOf(settle(open, 0)),
    },
    {
      id: 'riesgo-abierto',
      label: 'Riesgo abierto',
      value: formatDollars(atRisk),
      hint: !position
        ? 'Sin posición'
        : atRisk > 0
          ? `${formatNumber(settle(atRisk / unit, 1), 1)}R si salta el stop`
          : 'Stop en la entrada o mejor',
      tone: atRisk > unit * MOVED_AWAY ? 'bad' : 'default',
    },
  ]
}

/* ── the order ticket ── */

const fieldDisplay = (id: TicketFieldId, value: number) => {
  if (id === 'riskPct') return formatPercent(value / 100, 2)
  if (id === 'stopDistance') return formatPrice(value)
  return value === 0 ? 'Sin objetivo' : formatR(value, 1).replace('+', '')
}

export const ticketFields = (
  ticket: Ticket,
  onChange: (id: TicketFieldId, value: number) => void,
): TicketField[] =>
  TICKET_FIELDS.map((definition) => ({
    id: definition.id,
    label: definition.label,
    min: definition.min,
    max: definition.max,
    step: definition.step,
    value: ticket[definition.id],
    display: fieldDisplay(definition.id, ticket[definition.id]),
    onChange: (next: SliderValue) => onChange(definition.id, firstValue(next)),
  }))

/** A slider value put back inside its range and on a clean decimal. */
export const withField = (
  ticket: Ticket,
  id: TicketFieldId,
  value: number,
): Ticket => {
  const definition = TICKET_FIELDS.find((field) => field.id === id)
  if (!definition || !Number.isFinite(value)) return ticket
  return {
    ...ticket,
    [id]: toCents(Math.min(definition.max, Math.max(definition.min, value))),
  }
}

/** The option a toggle group reported, or null when it reported none. */
export const pickValue = <Value extends string>(
  options: ChoiceOption<Value>[],
  next: string[],
): Value | null =>
  options.find((option) => option.value === next[0])?.value ?? null

/** The position-size arithmetic, one step per line. */
export const sizingLines = (
  plan: OrderPlan,
  ticket: Ticket,
  balance: number,
): SizingLine[] => [
  {
    id: 'riesgo',
    label: 'Riesgo permitido',
    formula: `${formatPercent(ticket.riskPct / 100, 2)} de ${money(balance)}`,
    value: money(plan.budget),
  },
  {
    id: 'distancia',
    label: 'Riesgo por acción',
    formula:
      plan.side === 'long'
        ? `${formatPrice(plan.reference)} − ${formatPrice(plan.stop)}`
        : `${formatPrice(plan.stop)} − ${formatPrice(plan.reference)}`,
    value: money(plan.distance),
  },
  {
    id: 'tamano',
    label: 'Tamaño',
    formula: `${money(plan.budget)} ÷ ${money(plan.distance)}`,
    value: sharesOf(plan.ideal),
  },
  {
    id: 'valor',
    label: 'Valor de la posición',
    formula: `${formatNumber(plan.qty)} × ${formatPrice(plan.reference)}`,
    value: `${formatDollars(plan.value)} (${formatPercent(balance > 0 ? plan.value / balance : 0, 0)} de la cuenta)`,
  },
]

export const planLevels = (plan: OrderPlan) => {
  const origin = `desde el último cierre, ${formatPrice(plan.reference)}. La entrada será la apertura de la vela siguiente`
  return plan.target === null
    ? `Stop en ${formatPrice(plan.stop)} y sin objetivo: la salida queda a cargo del stop o de un cierre a mercado. El stop se mide ${origin}.`
    : `Stop en ${formatPrice(plan.stop)} y objetivo en ${formatPrice(plan.target)}, los dos medidos ${origin}.`
}

export const planNote = (plan: OrderPlan, balance: number) => {
  if (plan.ideal < 1)
    return 'Con ese riesgo y esa distancia el tamaño da menos de una acción. No hay orden que enviar.'
  if (plan.qty < 1) return 'El efectivo no alcanza para una sola acción.'
  if (plan.isCapped)
    return `La regla pide ${sharesOf(plan.ideal)} y el efectivo alcanza para ${formatNumber(plan.affordable)}: la cuenta no usa apalancamiento. Con ese tamaño arriesga ${formatPercent(balance > 0 ? plan.risk / balance : 0, 2)}.`
  return ''
}

export const swingLabel = (side: Side) =>
  side === 'long'
    ? `Stop bajo el mínimo de ${formatNumber(SWING_BARS)} velas`
    : `Stop sobre el máximo de ${formatNumber(SWING_BARS)} velas`

export const stopStepLabel = (sign: -1 | 1) =>
  `${sign < 0 ? 'Bajar' : 'Subir'} el stop ${formatPrice(STOP_STEP)}`

export const positionTitle = (position: Position) =>
  `${position.side === 'long' ? 'Compra' : 'Venta en corto'} de ${sharesOf(position.qty)} abierta`

export const positionRows = (session: Session, bars: Bar[]): SizingLine[] => {
  const { position } = session
  if (!position) return []
  const unit = position.initialRisk > 0 ? position.initialRisk : 1
  const atStop = stopFillR(position)
  const atTarget =
    position.target === null
      ? 0
      : (direction(position.side) *
          (position.target - position.entryPrice) *
          position.qty -
          2 * COMMISSION) /
        unit

  return [
    {
      id: 'entrada',
      label: 'Entrada',
      formula: `Vela ${formatNumber(position.entryIndex + 1)}`,
      value: formatPrice(position.entryPrice),
    },
    {
      id: 'stop',
      label: 'Stop',
      formula: `Si salta ahí: ${formatR(atStop)}`,
      value: formatPrice(position.stop),
    },
    {
      id: 'objetivo',
      label: 'Objetivo',
      formula:
        position.target === null
          ? 'Sale por el stop o a mercado'
          : `Si llega: ${formatR(atTarget)}`,
      value:
        position.target === null ? 'Ninguno' : formatPrice(position.target),
    },
    {
      id: 'cierre',
      label: 'Último cierre',
      formula: `1R = ${money(position.initialRisk)}`,
      value: formatPrice(lastClose(session, bars)),
    },
  ]
}

/* ── missions ── */

const trailing = (trades: Trade[], test: (trade: Trade) => boolean) => {
  let run = 0
  for (let index = trades.length - 1; index >= 0; index -= 1) {
    if (!test(trades[index])) break
    run += 1
  }
  return run
}

/** Length of the current run of trades that keep a mission's rule. */
export const missionStreak = (id: MissionId, trades: Trade[]) => {
  if (id === 'riesgo-fijo')
    return trailing(trades, (trade) => trade.riskPct === 1)
  if (id === 'stop-quieto')
    return trailing(trades, (trade) => !hasMovedAway(trade))
  if (id === 'con-tendencia')
    return trailing(trades, (trade) => trade.withTrend)
  if (id === 'un-plan') {
    const last = trades[trades.length - 1]
    if (!last || last.setup === 'sin-plan') return 0
    return trailing(trades, (trade) => trade.setup === last.setup)
  }
  return 0
}

const missionProgress = (mission: Mission, trades: Trade[]) => {
  if (mission.streak === null) return MISSION_MANUAL
  const run = missionStreak(mission.id, trades)
  return run >= mission.streak
    ? `Racha de ${formatNumber(run)}: la bitácora ya la muestra cumplida.`
    : `Racha actual en la bitácora: ${formatNumber(run)} de ${formatNumber(mission.streak)}.`
}

export const missionItems = (
  log: MissionLog,
  trades: Trade[],
  onToggle: (id: MissionId) => void,
): MissionItem[] =>
  MISSIONS.map((mission) => ({
    id: mission.id,
    title: mission.title,
    detail: mission.detail,
    progress: missionProgress(mission, trades),
    isDone: log.done.includes(mission.id),
    onToggle: () => onToggle(mission.id),
  }))

export const toggleMission = (log: MissionLog, id: MissionId): MissionLog => ({
  done: log.done.includes(id)
    ? log.done.filter((item) => item !== id)
    : [...log.done, id],
})

export const missionSummary = (log: MissionLog) => {
  const done = MISSIONS.filter((mission) =>
    log.done.includes(mission.id),
  ).length
  return `${formatNumber(done)} de ${formatNumber(MISSIONS.length)} misiones marcadas`
}

/* ── stored state ── */

/** A stored session is kept only if it is well formed and consistent. */
export const isSession = (value: unknown): value is Session => {
  const parsed = SessionSchema.safeParse(value)
  if (!parsed.success) return false
  const { position, cursor, isFinished } = parsed.data
  if (position && position.entryIndex > cursor) return false
  if (isFinished) return position === null && cursor === MARKET_LENGTH - 1
  return true
}

export const isJournal = (value: unknown): value is Journal =>
  JournalSchema.safeParse(value).success

export const isTicket = (value: unknown): value is Ticket =>
  TicketSchema.safeParse(value).success

export const isMissionLog = (value: unknown): value is MissionLog =>
  MissionLogSchema.safeParse(value).success
