import {
  COMMISSION,
  DEBRIEF_BROKEN_R,
  DEBRIEF_LOSS_SHARE,
  DEBRIEF_OVER_PLAN,
  DEBRIEF_UNEVEN,
  MARKET_LENGTH,
  MOVED_AWAY,
  SETUP_IDS,
  SLIPPAGE,
  SMALL_SAMPLE,
  START_BALANCE,
  STOP_STEP,
  SWING_BARS,
  TREND_PERIOD,
  WARMUP,
} from '@/app/(es)/simulador/constants'
import type {
  MissionLog,
  Position,
  Session,
  Ticket,
  Trade,
} from '@/app/(es)/simulador/schema'
import type {
  ClosedTrade,
  Debrief,
  Feedback,
  JournalStats,
  Mission,
  MissionId,
  MissionItem,
  OrderPlan,
  SceneInput,
  SessionSummary,
  Side,
  SimEvent,
  SizingLine,
  TicketField,
  TicketFieldId,
  TradeRow,
} from '@/app/(es)/simulador/types'
import {
  direction,
  equityOf,
  eventTone,
  hasMovedAway,
  holdReturn,
  lastClose,
  levelAnchors,
  marketBars,
  missionStreak,
  openResult,
  planOrder,
  sessionReturn,
  settle,
  stopFillR,
  stopOutcome,
  toneOf,
} from '@/app/(es)/simulador/utils'
import {
  ENTRY_MARKS,
  EXIT_MARKS,
  GAP_SUFFIX,
  MARKETS,
  MISSION_MANUAL,
  MISSIONS,
  REASON_LABELS,
  SETUP_LABELS,
  SIDE_LABELS,
  SURPRISE_LABEL,
  TICKET_FIELDS,
  TREND_LABEL,
} from '@/app/en/simulador/constants'
import type { SliderValue, StatItem } from '@/lib/controls/types'
import { firstValue } from '@/lib/controls/utils'
import { mean } from '@/lib/finance/utils'
import {
  formatDollars,
  formatNumber,
  formatPercent,
  formatPrice,
  formatSignedPercent,
} from '@/lib/format-en/utils'
import { sma } from '@/lib/market/indicators'
import type { Bar, Level, Marker, Scenario } from '@/lib/market/types'

// The English text of the simulator. The engine (fills, sizing, the journal
// numbers) and its small helpers come from the Spanish route's utils.

/* ── small helpers ── */

const money = (value: number) => formatDollars(settle(value, 2), 2)

const signedMoney = (value: number, digits = 2) => {
  const clean = settle(value, digits)
  return `${clean > 0 ? '+' : ''}${formatDollars(clean, digits)}`
}

const signedPercent = (value: number) => formatSignedPercent(settle(value, 3))

const plural = (count: number, one: string, many: string) =>
  `${formatNumber(count)} ${count === 1 ? one : many}`

const sharesOf = (count: number) => plural(count, 'share', 'shares')

const tradesOf = (count: number) => plural(count, 'trade', 'trades')

/** A result in units of the risk taken at entry: "+1.85R". */
export const formatR = (value: number, digits = 2) => {
  const clean = settle(value, digits)
  return `${clean > 0 ? '+' : ''}${formatNumber(clean, digits)}R`
}

/* ── the journal ── */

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
      )} winners`,
      value: formatR(mean(group.map((trade) => trade.r))),
    }))

export const journalStatItems = (
  stats: JournalStats,
  session: Session,
  bars: Bar[],
): StatItem[] => [
  {
    id: 'operaciones',
    label: 'Trades',
    value: formatNumber(stats.count),
    hint: `${formatNumber(stats.wins)} with a profit`,
  },
  {
    id: 'aciertos',
    label: 'Win rate',
    value: formatPercent(stats.winRate, 0),
    hint: 'Of the closed trades',
  },
  {
    id: 'ganancia-media',
    label: 'Average win',
    value: formatR(stats.averageWin),
    tone: stats.averageWin > 0 ? 'good' : 'default',
    hint: 'Of the ones that won',
  },
  {
    id: 'perdida-media',
    label: 'Average loss',
    value: formatR(stats.averageLoss),
    tone: stats.averageLoss < 0 ? 'bad' : 'default',
    hint: 'Of the ones that lost',
  },
  {
    id: 'esperanza',
    label: 'Expectancy',
    value: formatR(stats.expectancy),
    tone: toneOf(settle(stats.expectancy, 2)),
    hint: 'Average per trade',
  },
  {
    id: 'caida-maxima',
    label: 'Maximum drawdown',
    value: formatPercent(settle(stats.drawdown, 3)),
    tone: stats.drawdown < 0 ? 'bad' : 'default',
    hint: 'Of the balance, between trades',
  },
  {
    id: 'resultado',
    label: 'Result',
    value: signedMoney(stats.total, 0),
    tone: toneOf(settle(stats.total, 0)),
    hint: `${signedPercent(stats.total / START_BALANCE)} on ${formatDollars(START_BALANCE)}`,
  },
  {
    id: 'comprar-y-mantener',
    label: 'Buy and hold',
    value: signedPercent(holdReturn(bars, session)),
    hint: `This session. Your account: ${signedPercent(sessionReturn(session, bars))}`,
  },
]

export const journalReading = (stats: JournalStats) => {
  if (stats.count === 0)
    return 'No closed trades yet. The curve and the table fill in with the first exit.'
  if (stats.count < SMALL_SAMPLE)
    return `${tradesOf(stats.count)} so far. Until you have about ${formatNumber(SMALL_SAMPLE)} made with the same rule, each new result moves the expectancy a lot.`
  if (stats.expectancy > 0)
    return `Over ${tradesOf(stats.count)} you made ${formatR(stats.expectancy)} on average on each one, with a ${formatPercent(stats.winRate, 0)} win rate. That number describes these example candles and this way of trading them.`
  return `Over ${tradesOf(stats.count)} the average per trade was ${formatR(stats.expectancy)}, with a ${formatPercent(stats.winRate, 0)} win rate. The “Plan” column shows where most of it went.`
}

export const curveLabel = (stats: JournalStats) =>
  `Cumulative result of the account, in dollars and starting from zero, after each closed trade: ${tradesOf(stats.count)} so far.`

/* ── the debrief ── */

const worstCause = (trade: Trade) => {
  if (trade.isGap && trade.reason === 'stop')
    return 'the candle opened with a gap beyond the stop'
  if (hasMovedAway(trade)) return 'you moved the stop away with the trade open'
  return 'the exit ended up far from the stop you entered with'
}

const overCause = (trade: Trade) =>
  hasMovedAway(trade)
    ? 'because you moved the stop away with the trade open'
    : 'because the entry filled farther from the stop than the last close'

const debriefBody = (
  trades: Trade[],
  startBalance: number,
): Pick<Debrief, 'id' | 'text'> => {
  const count = trades.length
  if (count === 0)
    return {
      id: 'sin-operaciones',
      text: 'You opened no trades this session, and your account stayed the same.',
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
          ? 'Everything you lost'
          : `${formatPercent(share, 0)} of what you lost`
      } this session came from a single trade, which ended at ${formatR(worst.r)} because ${worstCause(worst)}.`,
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
      text: `In ${formatNumber(over.length)} of ${tradesOf(count)} you had more at stake than you set on the order. In the largest it was ${money(largest.maxRisk)} when the plan said ${money(largest.plannedRisk)}, ${overCause(largest)}.`,
    }
  }

  const risks = trades.map((trade) => trade.riskPct)
  const lowest = Math.min(...risks)
  const highest = Math.max(...risks)
  if (highest >= lowest * DEBRIEF_UNEVEN)
    return {
      id: 'tamano-irregular',
      text: `You risked between ${formatPercent(lowest / 100, 2)} and ${formatPercent(highest / 100, 2)} per trade. With sizes that different, the session’s result depends on which trades happened to be the big ones.`,
    }

  const unplanned = trades.filter((trade) => trade.setup === 'sin-plan').length
  if (unplanned * 2 >= count)
    return {
      id: 'sin-plan',
      text: `${
        count === 1
          ? 'Your only trade was placed'
          : `${formatNumber(unplanned)} of your ${tradesOf(count)} were placed`
      } without a plan marked on the order. Without that label, the journal cannot tell you which kind of entry to repeat.`,
    }

  if (net < 0)
    return {
      id: 'perdida-ordenada',
      text: `You lost ${money(-net)} over ${tradesOf(count)}, and the worst ended at ${formatR(worst.r)}. The position size did its job: the session took ${formatPercent(-net / startBalance, 2)} of the account.`,
    }

  return {
    id: 'resultado-positivo',
    text: `You closed ${tradesOf(count)} with an expectancy of ${formatR(mean(trades.map((trade) => trade.r)))} per trade. ${
      count < SMALL_SAMPLE
        ? 'With so few, a method cannot yet be told apart from a good streak.'
        : 'Compare that number with the one from other sessions before you give it weight.'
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
  comparison: `On the same candles, buying on candle ${formatNumber(WARMUP + 1)} and holding to the end returned ${signedPercent(holdReturn(bars, session))}. Your account: ${signedPercent(sessionReturn(session, bars))}.`,
})

export const sessionSummary = (
  session: Session,
  trades: Trade[],
  bars: Bar[],
): SessionSummary => ({
  title:
    session.mode === 'sorpresa'
      ? `The surprise market was: ${MARKETS[session.market].name}`
      : `Session over: ${MARKETS[session.market].name}`,
  reveal: MARKETS[session.market].reveal,
  debrief: buildDebrief(trades, session, bars),
})

/* ── feedback ── */

const beyondStop = (side: Side) => (side === 'long' ? 'below' : 'above')

const resultText = (trade: ClosedTrade) =>
  `Result: ${signedMoney(trade.pnl)} (${formatR(trade.r)}).`

const describeClose = (
  event: Extract<SimEvent, { kind: 'closed' }>,
): string => {
  const { trade, open, stop } = event
  const exit = formatPrice(trade.exitPrice)

  if (trade.reason === 'stop' && trade.isGap)
    return `The candle opened at ${formatPrice(open)}, ${beyondStop(trade.side)} your stop at ${formatPrice(stop)}, and the stop executed at ${exit}. ${resultText(trade)} A stop limits the loss as long as the price passes through it. When the open jumps past it, the order fills at the first price available.`
  if (trade.reason === 'stop') {
    const base = `The price touched your stop at ${formatPrice(stop)} and the order executed at ${exit}. ${resultText(trade)}`
    const isWider = direction(trade.side) * (stop - trade.initialStop) < 0
    if (trade.r < -1 && isWider)
      return `${base} The stop was no longer where you put it at entry: by moving it away, the loss went beyond 1R.`
    if (trade.r < -1)
      return `${base} What goes beyond −1R is the two commissions and the slippage.`
    return base
  }
  if (trade.reason === 'target' && trade.isGap)
    return `The candle opened at ${formatPrice(open)}, beyond the target, and the order filled at the open, at a better price than planned. ${resultText(trade)}`
  if (trade.reason === 'target')
    return `The price reached the target and the order executed at ${exit}. ${resultText(trade)}`
  if (trade.reason === 'manual')
    return `You closed at market at ${exit}: the candle opened at ${formatPrice(open)} and slippage took ${formatDollars(SLIPPAGE, 2)} per share. ${resultText(trade)}`
  return `The candles ran out and the position was closed near the last close, at ${exit}. ${resultText(trade)}`
}

const describeFill = (event: Extract<SimEvent, { kind: 'filled' }>) => {
  const { position, open, reference, balance, isCapped } = event
  const verb = position.side === 'long' ? 'You bought' : 'You sold short'
  const drift = position.side === 'long' ? 'added' : 'subtracted'
  const share = balance > 0 ? position.initialRisk / balance : 0
  const isOffPlan =
    Math.abs(position.initialRisk - position.plannedRisk) >
    position.plannedRisk * 0.05
  const lead = `${verb} ${sharesOf(position.qty)} at ${formatPrice(position.entryPrice)}: the candle opened at ${formatPrice(open)} and slippage ${drift} ${formatPrice(SLIPPAGE)}. On this trade 1R is ${money(position.initialRisk)}, ${formatPercent(share, 2)} of the account.`

  if (isCapped)
    return `${lead} The cash did not cover all the shares the rule asked for, and the account does not use leverage.`
  if (isOffPlan)
    return `${lead} The rule asked to risk ${money(position.plannedRisk)}: the stop sat ${formatPrice(Math.abs(reference - position.stop))} from the last close and ${formatPrice(Math.abs(position.entryPrice - position.stop))} from the entry.`
  return lead
}

const describeStopMove = (event: Extract<SimEvent, { kind: 'stop-moved' }>) => {
  const outcome = `If it is hit there, the trade ends near ${formatR(event.outcomeR)}`
  if (event.outcomeR >= 0)
    return `Stop at ${formatPrice(event.to)}, on the profit side. ${outcome}.`
  if (event.isAway)
    return `You moved the stop away from ${formatPrice(event.from)} to ${formatPrice(event.to)}. ${outcome}${
      event.outcomeR < -1 ? ', more than you risked at entry' : ''
    }.`
  return `You moved the stop closer, to ${formatPrice(event.to)}. ${outcome}.`
}

const openStatus = (session: Session, bars: Bar[]) => {
  const { position } = session
  if (!position) return 'No open position.'
  const open = openResult(position, lastClose(session, bars))
  return `The position is still open and stands at ${formatR(
    position.initialRisk > 0 ? open / position.initialRisk : 0,
  )}.`
}

const describeReveal = (count: number, session: Session, bars: Bar[]) =>
  `${count === 1 ? 'One more candle.' : `${formatNumber(count)} more candles.`} ${openStatus(session, bars)}`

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
      return 'You removed the target. The exit is now up to the stop or a market close.'
    case 'finished':
      return 'The session is over: the summary is below.'
    case 'rejected':
      return event.why === 'size'
        ? 'With that risk and that stop distance the size comes to less than one share, so there is no order to send.'
        : 'The stop has to stay on the losing side of the last close. That move was not applied.'
    case 'cancelled':
      if (event.why === 'stop')
        return `The candle opened at ${formatPrice(event.open)}, beyond the planned stop, and the order was cancelled at no cost. With that open, the idea was already ruled out before you got in.`
      if (event.why === 'target')
        return `The candle opened at ${formatPrice(event.open)}, beyond the planned target, and the order was cancelled at no cost: there was no room left to run.`
      return `The candle opened at ${formatPrice(event.open)} and the cash did not cover a single share. The order was cancelled at no cost.`
  }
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
      ? `A new account with ${formatDollars(session.startBalance)} of play money and a blank journal. `
      : ''
  }${marketLabel(session)}: the first ${formatNumber(WARMUP)} candles are already on screen. Set up the order below or ask for the next candle.`,
})

/** What the desk says before the reader does anything on this visit. */
export const resumeFeedback = (session: Session, bars: Bar[]): Feedback => {
  if (session.isFinished)
    return {
      tone: 'default',
      text: 'The session is over. The summary is below, and you can load another market above.',
    }
  if (session.cursor === WARMUP - 1 && !session.position)
    return startFeedback(session, false)
  return {
    tone: 'default',
    text: `Session resumed at candle ${formatNumber(session.cursor + 1)} of ${formatNumber(MARKET_LENGTH)}. ${openStatus(session, bars)}`,
  }
}

/* ── the desk ── */

export const marketLabel = (session: Session) =>
  session.mode === 'sorpresa' && !session.isFinished
    ? SURPRISE_LABEL
    : MARKETS[session.market].name

export const progressLabel = (session: Session) =>
  `Candle ${formatNumber(session.cursor + 1)} of ${formatNumber(MARKET_LENGTH)}`

/** The assumptions printed under the simulator, from the same constants. */
export const deskAssumptions = () =>
  `Example data: five markets drawn for practice, not the history of any real price. The account is play money: a fictional ${formatDollars(START_BALANCE)}. The costs are assumptions of the simulator: ${formatDollars(COMMISSION)} commission per order and ${formatDollars(SLIPPAGE, 2)} slippage per share on entries, stops and market closes. The session and the journal are saved only in this browser.`

/** What "Start over" erases, said before it happens. */
export const resetNote = () =>
  `This erases the session and the journal, and puts the account back at ${formatDollars(START_BALANCE)} of play money. The missions you ticked do not change.`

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
  { price: position.entryPrice, label: 'Entry', tone: 'primary' },
  { price: position.stop, label: 'Stop', tone: 'bear', dashed: true },
  ...(position.target === null
    ? []
    : [
        {
          price: position.target,
          label: 'Target',
          tone: 'bull',
          dashed: true,
        } satisfies Level,
      ]),
]

const previewLevels = (
  preview: NonNullable<SceneInput['preview']>,
): Level[] => [
  { price: preview.stop, label: 'Planned stop', tone: 'bear', dashed: true },
  ...(preview.target === null
    ? []
    : [
        {
          price: preview.target,
          label: 'Planned target',
          tone: 'bull',
          dashed: true,
        } satisfies Level,
      ]),
]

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

export const deskChartLabel = (
  session: Session,
  bars: Bar[],
  scene: Scenario,
) => {
  const { position } = session
  const holding = position
    ? ` Open position: ${SIDE_LABELS[position.side].toLowerCase()} ${sharesOf(position.qty)}, with entry at ${formatPrice(position.entryPrice)} and stop at ${formatPrice(position.stop)}.`
    : ' No open position.'
  return `Candlestick chart of an example market, with the ${formatNumber(TREND_PERIOD)}-candle average. ${formatNumber(scene.bars.length)} candles on screen out of ${formatNumber(session.cursor + 1)} revealed; last close at ${formatPrice(lastClose(session, bars))}.${holding}`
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
      label: 'Account value',
      value: formatDollars(equity),
      hint: `${signedPercent(equity / START_BALANCE - 1)} from ${formatDollars(START_BALANCE)} of play money`,
      tone: toneOf(settle(equity - START_BALANCE, 0)),
    },
    {
      id: 'efectivo',
      label: 'Free cash',
      value: formatDollars(session.balance - tied),
      hint: position ? 'The rest backs the position' : 'Nothing in the market',
    },
    {
      id: 'posicion',
      label: 'Position',
      value: position
        ? `${SIDE_LABELS[position.side]} ${formatNumber(position.qty)}`
        : 'None',
      hint: position
        ? `Entry at ${formatPrice(position.entryPrice)}`
        : 'No shares',
    },
    {
      id: 'sin-realizar',
      label: 'Unrealised result',
      value: position ? signedMoney(open, 0) : formatDollars(0),
      hint: position ? formatR(open / unit, 1) : 'No position',
      tone: toneOf(settle(open, 0)),
    },
    {
      id: 'riesgo-abierto',
      label: 'Open risk',
      value: formatDollars(atRisk),
      hint: !position
        ? 'No position'
        : atRisk > 0
          ? `${formatNumber(settle(atRisk / unit, 1), 1)}R if the stop is hit`
          : 'Stop at the entry or better',
      tone: atRisk > unit * MOVED_AWAY ? 'bad' : 'default',
    },
  ]
}

/* ── the order ticket ── */

const fieldDisplay = (id: TicketFieldId, value: number) => {
  if (id === 'riskPct') return formatPercent(value / 100, 2)
  if (id === 'stopDistance') return formatPrice(value)
  return value === 0 ? 'No target' : formatR(value, 1).replace('+', '')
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

/** The position-size arithmetic, one step per line. */
export const sizingLines = (
  plan: OrderPlan,
  ticket: Ticket,
  balance: number,
): SizingLine[] => [
  {
    id: 'riesgo',
    label: 'Allowed risk',
    formula: `${formatPercent(ticket.riskPct / 100, 2)} of ${money(balance)}`,
    value: money(plan.budget),
  },
  {
    id: 'distancia',
    label: 'Risk per share',
    formula:
      plan.side === 'long'
        ? `${formatPrice(plan.reference)} − ${formatPrice(plan.stop)}`
        : `${formatPrice(plan.stop)} − ${formatPrice(plan.reference)}`,
    value: money(plan.distance),
  },
  {
    id: 'tamano',
    label: 'Size',
    formula: `${money(plan.budget)} ÷ ${money(plan.distance)}`,
    value: sharesOf(plan.ideal),
  },
  {
    id: 'valor',
    label: 'Position value',
    formula: `${formatNumber(plan.qty)} × ${formatPrice(plan.reference)}`,
    value: `${formatDollars(plan.value)} (${formatPercent(balance > 0 ? plan.value / balance : 0, 0)} of the account)`,
  },
]

export const planLevels = (plan: OrderPlan) => {
  const origin = `from the last close, ${formatPrice(plan.reference)}. The entry will be the open of the next candle`
  return plan.target === null
    ? `Stop at ${formatPrice(plan.stop)} and no target: the exit is up to the stop or a market close. The stop is measured ${origin}.`
    : `Stop at ${formatPrice(plan.stop)} and target at ${formatPrice(plan.target)}, both measured ${origin}.`
}

export const planNote = (plan: OrderPlan, balance: number) => {
  if (plan.ideal < 1)
    return 'With that risk and that distance the size comes to less than one share. There is no order to send.'
  if (plan.qty < 1) return 'The cash does not cover a single share.'
  if (plan.isCapped)
    return `The rule asks for ${sharesOf(plan.ideal)} and the cash covers ${formatNumber(plan.affordable)}: the account does not use leverage. With that size you risk ${formatPercent(balance > 0 ? plan.risk / balance : 0, 2)}.`
  return ''
}

export const swingLabel = (side: Side) =>
  side === 'long'
    ? `Stop below the ${formatNumber(SWING_BARS)}-candle low`
    : `Stop above the ${formatNumber(SWING_BARS)}-candle high`

export const stopStepLabel = (sign: -1 | 1) =>
  `${sign < 0 ? 'Lower' : 'Raise'} the stop by ${formatPrice(STOP_STEP)}`

export const positionTitle = (position: Position) =>
  `Open ${position.side === 'long' ? 'buy' : 'short sale'} of ${sharesOf(position.qty)}`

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
      label: 'Entry',
      formula: `Candle ${formatNumber(position.entryIndex + 1)}`,
      value: formatPrice(position.entryPrice),
    },
    {
      id: 'stop',
      label: 'Stop',
      formula: `If it is hit: ${formatR(atStop)}`,
      value: formatPrice(position.stop),
    },
    {
      id: 'objetivo',
      label: 'Target',
      formula:
        position.target === null
          ? 'Exits by the stop or at market'
          : `If it is reached: ${formatR(atTarget)}`,
      value: position.target === null ? 'None' : formatPrice(position.target),
    },
    {
      id: 'cierre',
      label: 'Last close',
      formula: `1R = ${money(position.initialRisk)}`,
      value: formatPrice(lastClose(session, bars)),
    },
  ]
}

/* ── missions ── */

const missionProgress = (mission: Mission, trades: Trade[]) => {
  if (mission.streak === null) return MISSION_MANUAL
  const run = missionStreak(mission.id, trades)
  return run >= mission.streak
    ? `Streak of ${formatNumber(run)}: the journal already shows it done.`
    : `Current streak in the journal: ${formatNumber(run)} of ${formatNumber(mission.streak)}.`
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

export const missionSummary = (log: MissionLog) => {
  const done = MISSIONS.filter((mission) =>
    log.done.includes(mission.id),
  ).length
  return `${formatNumber(done)} of ${formatNumber(MISSIONS.length)} missions ticked`
}
