import {
  ACTIVE_HOUSEHOLDS,
  ACTIVE_TRADER_RETURN,
  ANATOMY_ACCOUNT,
  ANATOMY_MEAN,
  ANATOMY_RISK,
  ANATOMY_TAPE,
  ANATOMY_TARGET_R,
  BREAKEVEN_DISTANCES,
  BREAKOUT_ENTRY,
  BREAKOUT_EXIT,
  CAPITAL_GAINS_RATE,
  CFD_LOSS_CMC,
  CFD_LOSS_IG,
  CFD_LOSS_SAXO,
  CFD_LOSS_XTB,
  CNMV_COSTS_MILLIONS,
  CNMV_LOSER_SHARE,
  CNMV_LOSSES_MILLIONS,
  COIN_FLIP,
  COMMISSION_EXAMPLE_SHARES,
  DECAY_OUT_OF_SAMPLE,
  DECAY_POST_PUBLICATION,
  DECAY_PREDICTORS,
  EQUITY_START,
  HALF_SPREAD,
  HAPI_CLEARING_FEE,
  IBKR_MIN_ORDER,
  IBKR_PER_SHARE,
  IG_EURUSD_SPREAD,
  INDIA_REPEAT_LOSERS,
  LUCK_TRADES,
  LUCK_WINS,
  MARGIN_MIN_EQUITY,
  MARKET_RETURN_1991_1996,
  ORDER_HISTORY,
  ORDERS_PER_TRADE,
  PATHS_DRAWN,
  PATHS_SIMULATED,
  PDT_MIN_EQUITY,
  REVERSION_BAND,
  REVERSION_MEAN,
  RISK_PER_TRADE,
  STOP_LIMIT_OFFSET,
  TAIWAN_TOP_NET_DAILY,
  TREND_FAST,
  TREND_SLOW,
} from '@/app/(es)/estrategias/constants'
import type {
  BacktestCase,
  BacktestSummary,
  DrillScore,
  ExpectancyInput,
  ExpectancyResult,
  FrequencyInput,
  OrderOutcome,
  OrderType,
  OrderTypeId,
  OrderValues,
  OrderView,
  PlanField,
  PlanFieldId,
  PlanRow,
  RegimeId,
  StrategyId,
  StrategyRun,
  StrategyView,
  TradingPlan,
  TrapId,
  TrapOption,
} from '@/app/(es)/estrategias/types'
import {
  anatomyTrade,
  breakevenRate,
  buildTape,
  expectancyPerTrade,
  expectancyResult as simulateAccounts,
  frequencyCost,
  isWritten,
  luckChance,
  orderBars,
  planCount,
  roundTo,
  runStrategy,
  simulateOrder,
  tradeMarkers,
} from '@/app/(es)/estrategias/utils'
import {
  ANATOMY_PARTS,
  BACKTEST_CASES,
  EXPECTANCY_FIELDS,
  ORDER_TYPES,
  PLAN_FIELDS,
  PLAN_MISSING,
  READER_BAR_LABEL,
  REGIME_NOUNS,
  REGIMES,
  STRATEGIES,
  STRATEGY_READINGS,
  STYLE_FREQUENCIES,
  TRAPS,
} from '@/app/en/estrategias/constants'
import { CHART_COLORS } from '@/lib/charts/constants'
import type { ChartDatum } from '@/lib/charts/types'
import type { StatItem } from '@/lib/controls/types'
import { initialValues } from '@/lib/controls/utils'
import type { CompareRow } from '@/lib/course/types'
import {
  formatDollars,
  formatNumber,
  formatPercent,
  formatPrice,
  formatSignedPercent,
} from '@/lib/format-en/utils'
import { sma } from '@/lib/market/indicators'
import type { Bar, Level, Marker, Scenario } from '@/lib/market/types'

// The English text of the lesson. Price series, trades, order fills and the
// simulated accounts come from the Spanish route's utils, so both editions
// draw the same charts and quote the same counts.

/* ── shared helpers ── */

const formatR = (value: number, digits = 2) => {
  const rounded = roundTo(value, digits)
  return `${rounded > 0 ? '+' : ''}${formatNumber(rounded, digits)}R`
}

const formatSignedPrice = (value: number) => {
  const rounded = roundTo(value, 2)
  return `${rounded > 0 ? '+' : ''}${formatPrice(rounded)}`
}

/** Charts number sessions from 1. */
const sessionOf = (index: number) => formatNumber(index + 1)

const plural = (count: number, one: string, many: string) =>
  `${formatNumber(count)} ${count === 1 ? one : many}`

/** "a, b and c". */
const listOf = (items: string[]) =>
  items.length < 2
    ? items.join('')
    : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`

/** 5 → "5th", 21 → "21st". */
const ordinal = (value: number) => {
  const tens = value % 100
  const units = value % 10
  const suffix =
    tens >= 11 && tens <= 13
      ? 'th'
      : units === 1
        ? 'st'
        : units === 2
          ? 'nd'
          : units === 3
            ? 'rd'
            : 'th'
  return `${formatNumber(value)}${suffix}`
}

/* ── styles and the cost of frequency ── */

/** The yearly cost of each style at the reader's commission, spread and account. */
export const frequencyBars = (input: FrequencyInput): ChartDatum[] => [
  ...STYLE_FREQUENCIES.map((style) => ({
    estilo: style.label,
    hurdle: frequencyCost({ ...input, trades: style.trades }).hurdle,
    fill: CHART_COLORS.muted,
  })),
  {
    estilo: READER_BAR_LABEL,
    hurdle: frequencyCost(input).hurdle,
    fill: CHART_COLORS.signal,
  },
]

export const frequencyStats = (input: FrequencyInput): StatItem[] => {
  const cost = frequencyCost(input)

  return [
    {
      id: 'por-operacion',
      label: 'Cost per trade',
      value: formatDollars(cost.perTrade, 2),
      hint: `${formatPercent(cost.perTradeShare, 2)} of the position`,
    },
    {
      id: 'operaciones',
      label: 'Trades a year',
      value: formatNumber(cost.tradesPerYear),
    },
    {
      id: 'al-ano',
      label: 'Cost a year',
      value: formatDollars(cost.perYear),
    },
    {
      id: 'umbral',
      label: 'Return just to cover it',
      value: formatPercent(cost.hurdle),
      hint: 'Of the account, every year',
      tone: 'accent',
    },
  ]
}

export const frequencyReading = (input: FrequencyInput) => {
  const cost = frequencyCost(input)
  if (cost.perYear === 0)
    return 'With no commission and no spread, trading more costs nothing in this calculation. On a real platform, every market buy pays at least the spread.'

  return `With ${plural(input.trades, 'trade', 'trades')} a month, the account pays ${formatDollars(cost.perYear)} a year in commissions, spread and slippage: ${formatPercent(cost.hurdle)} of its ${formatDollars(input.account)}. The strategy has to earn that before it keeps a single dollar, and each trade needs a move of ${formatPercent(cost.perTradeShare, 2)} in its favour just to break even.`
}

export const frequencyCaption = () =>
  `Each bar applies your commission, spread, account and position size to an example frequency for each style, in trades a month: ${listOf(STYLE_FREQUENCIES.map((style) => `${formatNumber(style.trades)} for ${style.label.toLowerCase()}`))}. Those frequencies are assumptions for comparison, not statistics.`

export const frequencyLabel = (input: FrequencyInput) =>
  `Bar chart: yearly cost as a percentage of the account for position, swing, day trading, scalping and your setting of ${plural(input.trades, 'trade', 'trades')} a month.`

/** Dated figures the styles section quotes; each constant sits beside its source. */
export const styleFacts = () => ({
  perShare: formatDollars(IBKR_PER_SHARE, 3),
  minOrder: formatDollars(IBKR_MIN_ORDER, 2),
  exampleShares: formatNumber(COMMISSION_EXAMPLE_SHARES),
  examplePerShare: formatDollars(COMMISSION_EXAMPLE_SHARES * IBKR_PER_SHARE, 2),
  exampleRoundTrip: formatDollars(
    ORDERS_PER_TRADE *
      Math.max(IBKR_MIN_ORDER, COMMISSION_EXAMPLE_SHARES * IBKR_PER_SHARE),
    2,
  ),
  clearing: formatDollars(HAPI_CLEARING_FEE, 2),
  households: formatNumber(ACTIVE_HOUSEHOLDS),
  activeReturn: formatPercent(ACTIVE_TRADER_RETURN),
  marketReturn: formatPercent(MARKET_RETURN_1991_1996),
  pdtEquity: formatDollars(PDT_MIN_EQUITY),
  marginEquity: formatDollars(MARGIN_MIN_EQUITY),
  capitalGains: formatPercent(CAPITAL_GAINS_RATE, 0),
})

/* ── the six parts on a chart ── */

export const anatomyScenario = (): Scenario => {
  const bars = buildTape(ANATOMY_TAPE)
  const trade = anatomyTrade()

  return {
    bars,
    focus: [[trade.peakAt, bars.length - 1]],
    lines: [
      {
        label: `${ANATOMY_MEAN}-session average`,
        tone: 'alt',
        values: sma(
          bars.map((bar) => bar.c),
          ANATOMY_MEAN,
        ),
      },
    ],
    levels: [
      {
        price: trade.target,
        label: `Target (${formatR(ANATOMY_TARGET_R, 0)})`,
        tone: 'bull',
        dashed: true,
      },
      { price: trade.entry, label: 'Entry', tone: 'primary' },
      { price: trade.stop, label: 'Stop', tone: 'bear', dashed: true },
    ],
    markers: [
      { at: trade.peakAt, side: 'over', tone: 'neutral', text: 'High' },
      {
        at: trade.triggerAt,
        side: 'under',
        tone: 'primary',
        text: 'Trigger',
      },
      {
        at: trade.exitAt,
        side: 'over',
        tone: trade.result >= 0 ? 'bull' : 'bear',
        text: trade.result >= 0 ? 'Target' : 'Stop',
      },
    ],
  }
}

/** What each written rule produced on the example tape. */
export const anatomyRows = (): CompareRow[] => {
  const trade = anatomyTrade()
  const bars = buildTape(ANATOMY_TAPE)
  const budget = ANATOMY_ACCOUNT * ANATOMY_RISK
  const examples: Record<string, string> = {
    mercado: `An example series of ${plural(bars.length, 'session', 'sessions')}.`,
    setup: `High in session ${sessionOf(trade.peakAt)}; the pullback bottoms out in session ${sessionOf(trade.lowAt)}.`,
    disparador: `Session ${sessionOf(trade.triggerAt)} closes above the previous high. Buys at ${formatPrice(trade.entry)} at the open of session ${sessionOf(trade.entryAt)}.`,
    stop: `${formatPrice(trade.stop)}: ${formatPrice(trade.risk)} per share below the entry.`,
    salida: `Target at ${formatPrice(trade.target)}. ${trade.result < 0 ? `The stop came first, in session ${sessionOf(trade.exitAt)}.` : `It reached it in session ${sessionOf(trade.exitAt)}.`}`,
    tamano: `A ${formatDollars(ANATOMY_ACCOUNT)} account: ${formatDollars(budget)} at risk ÷ ${formatPrice(trade.risk)} = ${plural(trade.shares, 'share', 'shares')}.`,
  }

  return ANATOMY_PARTS.map((part) => ({
    id: part.id,
    label: part.label,
    cells: { regla: part.rule, ejemplo: examples[part.id] },
  }))
}

/** Figures the prose around the example quotes. */
export const anatomyFacts = () => {
  const trade = anatomyTrade()

  return {
    result: formatR(trade.result, 1),
    account: formatDollars(ANATOMY_ACCOUNT),
    loss: formatDollars(trade.shares * (trade.entry - trade.exit)),
    target: formatR(ANATOMY_TARGET_R, 0),
    exitSession: sessionOf(trade.exitAt),
  }
}

/* ── strategy versus market ── */

/** Names of the lines each rule draws, in the order the Spanish route draws them. */
const STRATEGY_LINE_LABELS: Record<StrategyId, string[]> = {
  tendencia: [`${TREND_FAST}-session average`, `${TREND_SLOW}-session average`],
  ruptura: [
    `High of the previous ${BREAKOUT_ENTRY} sessions`,
    `Low of the previous ${BREAKOUT_EXIT} sessions`,
  ],
  reversion: [
    `${REVERSION_MEAN}-session average`,
    `Average minus ${formatPercent(REVERSION_BAND, 0)}`,
  ],
}

const strategyStats = ({ summary }: StrategyRun): StatItem[] => [
  {
    id: 'operaciones',
    label: 'Trades',
    value: formatNumber(summary.trades),
  },
  {
    id: 'aciertos',
    label: 'Win rate',
    value: summary.trades ? formatPercent(summary.winRate, 0) : '—',
    hint: `${formatNumber(summary.wins)} of ${formatNumber(summary.trades)}`,
  },
  {
    id: 'resultado',
    label: 'Sum of results',
    value: formatSignedPercent(roundTo(summary.total, 3)),
    hint: 'Before costs',
    tone: summary.total >= 0 ? 'good' : 'bad',
  },
  {
    id: 'peor',
    label: 'Worst trade',
    value: summary.trades
      ? formatSignedPercent(roundTo(summary.worst, 3))
      : '—',
    tone: summary.worst < 0 ? 'bad' : 'default',
  },
]

const findStrategy = (id: StrategyId) =>
  STRATEGIES.find((strategy) => strategy.value === id) ?? STRATEGIES[0]

const findRegime = (id: RegimeId) =>
  REGIMES.find((regime) => regime.value === id) ?? REGIMES[0]

const strategyViews = new Map<string, StrategyView>()

export const strategyView = (
  strategy: StrategyId,
  regime: RegimeId,
): StrategyView => {
  const key = `${strategy}-${regime}`
  const cached = strategyViews.get(key)
  if (cached) return cached
  const run = runStrategy(strategy, regime)
  const last = run.trades[run.trades.length - 1]
  const openNote = last?.isOpen
    ? ' The last buy is still open and is valued at the close of the last session.'
    : ''
  const view: StrategyView = {
    rule: findStrategy(strategy).rule,
    description: findRegime(regime).description,
    scenario: {
      bars: run.bars,
      lines: run.signals.lines?.map((line, index) => ({
        ...line,
        label: STRATEGY_LINE_LABELS[strategy][index] ?? line.label,
      })),
      markers: run.trades.flatMap(tradeMarkers),
    },
    stats: strategyStats(run),
    reading: `${STRATEGY_READINGS[strategy][regime]}${openNote}`,
    label: `Candlestick chart of ${REGIME_NOUNS[regime]}, with the buys and sells of the “${findStrategy(strategy).label}” rule: ${plural(run.summary.trades, 'trade', 'trades')}, ${formatNumber(run.summary.wins)} at a profit.`,
  }
  strategyViews.set(key, view)
  return view
}

/** Winning trades as a clause that stays grammatical for any count. */
const winsClause = ({ trades, wins }: BacktestSummary) => {
  if (trades === 0) return 'there were no trades'
  if (trades === 1)
    return `the only trade closed ${wins ? 'with' : 'without'} a profit`
  if (wins === 0)
    return `none of the ${formatNumber(trades)} trades closed with a profit`
  if (wins === trades)
    return `all ${formatNumber(trades)} trades closed with a profit`

  return `${formatNumber(wins)} of the ${formatNumber(trades)} trades closed with a profit`
}

/** Counts the prose quotes from the lab, so text and chart never disagree. */
export const strategyFacts = () => ({
  trendInRange: winsClause(runStrategy('tendencia', 'rango').summary),
  reversionInRange: winsClause(runStrategy('reversion', 'rango').summary),
  reversionInTrend: winsClause(runStrategy('reversion', 'tendencia').summary),
})

/* ── orders ── */

const findOrderType = (id: OrderTypeId): OrderType =>
  ORDER_TYPES.find((type) => type.value === id) ?? ORDER_TYPES[0]

const orderLevels = (
  type: OrderType,
  values: OrderValues,
  lastSeen: number,
): Level[] => {
  if (type.value === 'limite')
    return [
      { price: values.limite, label: 'Limit', tone: 'primary', dashed: true },
    ]
  if (type.value === 'stop')
    return [
      { price: values.stop, label: 'Stop', tone: 'primary', dashed: true },
    ]
  if (type.value === 'stop-limite')
    return [
      {
        price: values.stopLimite,
        label: 'Stop',
        tone: 'primary',
        dashed: true,
      },
      {
        price: values.stopLimite + STOP_LIMIT_OFFSET,
        label: 'Limit',
        tone: 'neutral',
        dashed: true,
      },
    ]
  if (type.value === 'bracket')
    return [
      {
        price: values.bracketTarget,
        label: 'Target',
        tone: 'bull',
        dashed: true,
      },
      {
        price: values.bracketStop,
        label: 'Stop loss',
        tone: 'bear',
        dashed: true,
      },
    ]
  return [{ price: lastSeen, label: 'Last price', tone: 'neutral' }]
}

const orderMarkers = (outcome: OrderOutcome): Marker[] => [
  ...(outcome.triggeredAt !== null &&
  (!outcome.entry || outcome.entry.at !== outcome.triggeredAt)
    ? [
        {
          at: outcome.triggeredAt,
          side: 'over' as const,
          tone: 'neutral' as const,
          text: 'Triggered',
        },
      ]
    : []),
  ...(outcome.entry
    ? [
        {
          at: outcome.entry.at,
          side: 'under' as const,
          tone: 'primary' as const,
          text: `Buy ${formatPrice(outcome.entry.price)}`,
        },
      ]
    : []),
  ...(outcome.exit
    ? [
        {
          at: outcome.exit.at,
          side: 'over' as const,
          tone:
            outcome.exit.reason === 'objetivo'
              ? ('bull' as const)
              : ('bear' as const),
          text: `Sell ${formatPrice(outcome.exit.price)}`,
        },
      ]
    : []),
]

const entryStats = (type: OrderType, outcome: OrderOutcome): StatItem[] => {
  const { entry, wanted, lastClose } = outcome
  const slip = entry ? entry.price - wanted : 0

  return [
    {
      id: 'pedido',
      label: type.value === 'mercado' ? 'Last price seen' : 'Price asked',
      value: formatPrice(wanted),
    },
    {
      id: 'obtenido',
      label: 'Purchase price',
      value: entry ? formatPrice(entry.price) : 'Not filled',
    },
    {
      id: 'diferencia',
      label: 'Difference per share',
      value: entry ? formatSignedPrice(slip) : '—',
      hint: !entry
        ? ''
        : type.value === 'mercado'
          ? slip > 0
            ? 'More than the last price seen'
            : 'The last price seen or less'
          : slip > 0
            ? 'Paid more than asked'
            : 'The price asked or less',
      tone: !entry ? 'default' : slip > 0.005 ? 'bad' : 'good',
    },
    {
      id: 'cierre',
      label: 'Last close',
      value: formatPrice(lastClose),
      hint: entry
        ? `${formatSignedPrice(lastClose - entry.price)} since the purchase`
        : 'No position',
    },
  ]
}

const bracketStats = (
  values: OrderValues,
  outcome: OrderOutcome,
): StatItem[] => {
  const { entry, exit, lastClose } = outcome
  const risk = entry ? entry.price - values.bracketStop : 0
  const result = entry ? (exit ? exit.price : lastClose) - entry.price : 0

  return [
    {
      id: 'compra',
      label: 'Market buy',
      value: entry ? formatPrice(entry.price) : 'Pending',
    },
    {
      id: 'riesgo',
      label: 'Planned risk',
      value: entry ? formatPrice(risk) : '—',
      hint: 'Per share, down to the stop',
    },
    {
      id: 'venta',
      label: 'Sale',
      value: exit ? formatPrice(exit.price) : entry ? 'Open' : '—',
      hint: exit
        ? exit.reason === 'stop'
          ? 'At the stop'
          : 'At the target'
        : '',
    },
    {
      id: 'resultado',
      label: exit ? 'Result per share' : 'Result if it closes today',
      value: entry ? formatSignedPrice(result) : '—',
      hint: entry && risk > 0 ? formatR(result / risk, 1) : '',
      tone: !entry ? 'default' : result >= 0 ? 'good' : 'bad',
    },
  ]
}

const entryReading = (
  type: OrderType,
  outcome: OrderOutcome,
  bars: Bar[],
): string => {
  const { entry, wanted, triggeredAt } = outcome
  const lastSeen = bars[ORDER_HISTORY - 1].c

  if (type.value === 'mercado') {
    if (!entry) return 'The order goes out as soon as the next session opens.'
    return `It bought at ${formatPrice(entry.price)}, at the open of the next session. The last price seen was ${formatPrice(lastSeen)}: the difference is the jump at the open plus half the spread. A market order makes sure you buy; the market sets the price.`
  }

  if (type.value === 'limite') {
    if (!entry)
      return `The price has not dropped to ${formatPrice(wanted)}. The order is still waiting and may never fill.`
    return `It bought at ${formatPrice(entry.price)}, the limit or a better price. In exchange, it depended on the price dropping that far; if it does not, the order stays unfilled.`
  }

  if (triggeredAt === null)
    return `The price has not reached ${formatPrice(wanted)}. The order waits without doing anything.`

  const open = bars[triggeredAt].o
  const isGap = open > wanted
  if (type.value === 'stop') {
    if (!entry) return ''
    return isGap
      ? `Session ${sessionOf(triggeredAt)} opened at ${formatPrice(open)}, above the stop: there was a gap. The order became a market order and bought at ${formatPrice(entry.price)}, ${formatPrice(entry.price - wanted)} more per share than the price asked.`
      : `The price touched ${formatPrice(wanted)} and the order bought at ${formatPrice(entry.price)}. The difference is half the spread, because the stop fills as a market order.`
  }

  const limit = wanted + STOP_LIMIT_OFFSET
  if (!entry)
    return `Session ${sessionOf(triggeredAt)} opened at ${formatPrice(open)}, above the ${formatPrice(limit)} limit. The order triggered, but it does not fill until the price comes back to the limit: there is no purchase, and the breakout goes on without you.`
  return `The order triggered at ${formatPrice(wanted)} and bought at ${formatPrice(entry.price)}, without going past the ${formatPrice(limit)} limit.`
}

const bracketReading = (
  values: OrderValues,
  outcome: OrderOutcome,
  bars: Bar[],
): string => {
  const { entry, exit } = outcome
  if (!entry) return 'The buy goes out as soon as the next session opens.'
  const risk = entry.price - values.bracketStop

  if (!exit)
    return `It bought at ${formatPrice(entry.price)}. The stop loss at ${formatPrice(values.bracketStop)} and the target at ${formatPrice(values.bracketTarget)} are waiting; whichever fills first cancels the other.`

  const result = exit.price - entry.price
  if (exit.reason === 'objetivo')
    return `The price reached the target: sold at ${formatPrice(exit.price)}, ${formatSignedPrice(result)} per share (${formatR(result / risk, 1)}), and the stop was cancelled.`

  if (exit.isGap)
    return `Session ${sessionOf(exit.at - 1)} closed at ${formatPrice(bars[exit.at - 1].c)} and the next one opened at ${formatPrice(bars[exit.at].o)}, below the stop. The sale went through at ${formatPrice(exit.price)}: ${formatSignedPrice(result)} per share, ${formatR(result / risk, 1)} when the plan risked 1R (${formatPrice(risk)}).`

  return `The price touched the stop: sold at ${formatPrice(exit.price)}, ${formatSignedPrice(result)} per share (${formatR(result / risk, 1)}). It is the loss the plan had accepted, plus half the spread.`
}

export const orderCaption = () =>
  `Example data. A market buy pays ${formatPrice(HALF_SPREAD)} per share over the available price, half the spread, and a market sale receives ${formatPrice(HALF_SPREAD)} less. The stop-limit places its limit ${formatPrice(STOP_LIMIT_OFFSET)} above the stop. If a session touches both the stop and the target, the simulator counts the stop.`

/** Everything the order simulator shows for one order type, price and step. */
export const orderView = (
  id: OrderTypeId,
  values: OrderValues,
  revealed: number,
): OrderView => {
  const type = findOrderType(id)
  const all = orderBars(type)
  const total = all.length - ORDER_HISTORY
  const shown = Math.max(0, Math.min(revealed, total))
  const bars = all.slice(0, ORDER_HISTORY + shown)
  const outcome = simulateOrder(id, values, shown)
  const reading =
    shown === 0
      ? 'The order is in place and the market has not moved yet. Step forward one session to see what happens.'
      : type.value === 'bracket'
        ? bracketReading(values, outcome, all)
        : entryReading(type, outcome, all)

  return {
    summary: type.summary,
    fieldIds: type.fields,
    scenario: {
      bars,
      levels: orderLevels(type, values, all[ORDER_HISTORY - 1].c),
      markers: orderMarkers(outcome),
    },
    stats:
      type.value === 'bracket'
        ? bracketStats(values, outcome)
        : entryStats(type, outcome),
    reading,
    label: `Candlestick chart with a ${type.label.toLowerCase()} order: ${plural(shown, 'session', 'sessions')} after it was sent. ${reading}`,
    total,
    progress: `${formatNumber(shown)} of ${formatNumber(total)} sessions`,
  }
}

/* ── expectancy ── */

/** The Spanish route's simulated accounts, with the series named in English. */
export const expectancyResult = (input: ExpectancyInput): ExpectancyResult => {
  const result = simulateAccounts(input)

  return {
    ...result,
    series: result.series.map((series, slot) => ({
      ...series,
      label: `${ordinal(Math.round(((slot + 0.5) / PATHS_DRAWN) * 100))} percentile`,
    })),
  }
}

export const expectancyStats = (
  input: ExpectancyInput,
  result: ExpectancyResult,
): StatItem[] => [
  {
    id: 'esperanza',
    label: 'Expectancy per trade',
    value: formatR(result.net),
    hint: 'After costs',
    tone: result.net > 0 ? 'good' : 'bad',
  },
  {
    id: 'equilibrio',
    label: 'Win rate to break even',
    value: formatPercent(Math.min(result.breakeven, 1)),
    hint: `Without costs: ${formatPercent(result.breakevenNoCost)}`,
    tone: input.winRate >= result.breakeven ? 'default' : 'bad',
  },
  {
    id: 'abajo',
    label: 'Accounts that end lower',
    value: formatPercent(result.belowShare, 0),
    hint: `${formatNumber(result.below)} of ${formatNumber(PATHS_SIMULATED)}`,
    tone: result.belowShare > 0.5 ? 'bad' : 'default',
  },
  {
    id: 'mediana',
    label: 'Median account at the end',
    value: formatNumber(result.median),
    hint: `Started at ${formatNumber(EQUITY_START)}`,
  },
]

export const expectancyReading = (
  input: ExpectancyInput,
  result: ExpectancyResult,
) => {
  const net = roundTo(result.net, 2)
  const share = formatPercent(result.belowShare, 0)
  const after = `after ${plural(input.trades, 'trade', 'trades')}`
  const setup = `With a ${formatPercent(input.winRate, 0)} win rate, wins of ${formatNumber(input.avgWin, 1)}R and losses of ${formatNumber(input.avgLoss, 1)}R, the rule leaves ${formatR(result.net)} per trade after a cost of ${formatNumber(input.cost, 2)}R.`

  if (net < 0)
    return `${setup} With negative expectancy, each trade takes the account a little further from where it started: ${share} of the simulated accounts end lower ${after}. To break even it would have to be right ${formatPercent(Math.min(result.breakeven, 1))} of the time.`
  if (net === 0)
    return `${setup} With zero expectancy, each account’s result depends only on the order in which wins and losses arrive: ${share} of the simulated accounts end lower ${after}.`
  if (result.below === 0)
    return `${setup} None of the ${formatNumber(PATHS_SIMULATED)} simulated accounts ends lower ${after}. That result depends on the win rate and sizes of this setting holding up, and that is your assumption.`
  return `${setup} Even so, ${share} of the simulated accounts end below where they started ${after}: with the same rule, the order of the streaks changes the result.`
}

export const expectancyCaption = () =>
  `Example data, from a simulation with fixed random numbers: ${formatNumber(PATHS_SIMULATED)} accounts apply the same rule, each with its own order of wins and losses, and risk ${formatPercent(RISK_PER_TRADE, 0)} of their value on each trade. The chart draws ${formatNumber(PATHS_DRAWN)}, spread from the worst result to the best: in green the ones that end above ${formatNumber(EQUITY_START)} and in red the ones that end below. The win rate and sizes are your assumptions, not a prediction.`

export const expectancyLabel = (input: ExpectancyInput) =>
  `Line chart: ten simulated accounts of ${plural(input.trades, 'trade', 'trades')}, starting at ${formatNumber(EQUITY_START)}, ordered by their final result.`

/**
 * Figures quoted next to the lab: the worked example uses the lab's own
 * starting values, and the spread example a target as far away as the stop.
 */
export const expectancyFacts = () => {
  const example = initialValues(EXPECTANCY_FIELDS)
  const [near, far] = BREAKEVEN_DISTANCES.map((distance) => ({
    distance: formatNumber(distance),
    rate: formatPercent(
      breakevenRate(
        distance - IG_EURUSD_SPREAD,
        distance + IG_EURUSD_SPREAD,
        0,
      ),
    ),
  }))

  return {
    net: formatR(expectancyPerTrade(example)),
    trades: formatNumber(example.trades),
    below: formatPercent(simulateAccounts(example).belowShare, 0),
    winRate: formatPercent(example.winRate, 0),
    winShare: formatNumber(example.winRate, 2),
    lossShare: formatNumber(1 - example.winRate, 2),
    avgWin: formatNumber(example.avgWin, 0),
    avgLoss: formatNumber(example.avgLoss, 0),
    gross: formatR(expectancyPerTrade({ ...example, cost: 0 })),
    spread: formatNumber(IG_EURUSD_SPREAD, 1),
    noSpread: formatPercent(breakevenRate(1, 1, 0), 0),
    near,
    far,
  }
}

/* ── backtest drill ── */

export const trapRound = (turn: number): BacktestCase =>
  BACKTEST_CASES[(turn - 1) % BACKTEST_CASES.length]

const trapName = (id: TrapId) =>
  TRAPS.find((trap) => trap.id === id)?.name ?? ''

export const trapOptions = (
  round: BacktestCase,
  picked: TrapId | null,
  onPick: (id: TrapId) => void,
): TrapOption[] =>
  TRAPS.map((trap) => ({
    id: trap.id,
    name: trap.name,
    state:
      picked === null
        ? 'idle'
        : trap.id === round.trap
          ? 'correct'
          : trap.id === picked
            ? 'wrong'
            : 'idle',
    isDisabled: picked !== null,
    onSelect: () => onPick(trap.id),
  }))

export const trapStats = (score: DrillScore, turn: number): StatItem[] => [
  {
    id: 'caso',
    label: 'Case',
    value: `${formatNumber(((turn - 1) % BACKTEST_CASES.length) + 1)} of ${formatNumber(BACKTEST_CASES.length)}`,
  },
  {
    id: 'aciertos',
    label: 'Correct',
    value: `${formatNumber(score.right)} of ${formatNumber(score.total)}`,
  },
  {
    id: 'racha',
    label: 'Streak',
    value: formatNumber(score.streak),
    tone: score.streak >= 3 ? 'good' : 'default',
  },
]

export const trapFeedback = (round: BacktestCase, picked: TrapId | null) => {
  if (picked === null) return ''
  return picked === round.trap
    ? `Correct. ${round.explanation}`
    : `It is “${trapName(round.trap)}”. ${round.explanation}`
}

/** Figures the testing section quotes: a lucky run and the decay of published rules. */
export const testingFacts = () => ({
  luckTrades: formatNumber(LUCK_TRADES),
  luckWins: formatNumber(LUCK_WINS),
  luckChance: formatPercent(luckChance(LUCK_TRADES, LUCK_WINS, COIN_FLIP), 0),
  predictors: formatNumber(DECAY_PREDICTORS),
  outOfSample: formatPercent(DECAY_OUT_OF_SAMPLE, 0),
  postPublication: formatPercent(DECAY_POST_PUBLICATION, 0),
})

/* ── the written plan ── */

export const planFields = (
  plan: TradingPlan,
  onEdit: (id: PlanFieldId, text: string) => void,
): PlanField[] =>
  PLAN_FIELDS.map((field) => ({
    ...field,
    value: plan[field.id],
    isDone: isWritten(plan[field.id]),
    onChange: (event) => onEdit(field.id, event.target.value),
  }))

export const planRows = (plan: TradingPlan): PlanRow[] =>
  PLAN_FIELDS.map((field) => ({
    id: field.id,
    label: field.label,
    text: isWritten(plan[field.id]) ? plan[field.id].trim() : PLAN_MISSING,
    isDone: isWritten(plan[field.id]),
  }))

export const planProgress = (plan: TradingPlan) =>
  `${formatNumber(planCount(plan))} of ${formatNumber(PLAN_FIELDS.length)} parts written`

/* ── evidence ── */

/** Figures the evidence section quotes; each constant sits beside its source. */
export const evidenceFacts = () => ({
  topDaily: formatPercent(TAIWAN_TOP_NET_DAILY, 2),
  repeatLow: formatPercent(INDIA_REPEAT_LOSERS[0], 0),
  repeatHigh: formatPercent(INDIA_REPEAT_LOSERS[1], 0),
  ig: formatPercent(CFD_LOSS_IG, 0),
  cmc: formatPercent(CFD_LOSS_CMC, 0),
  saxo: formatPercent(CFD_LOSS_SAXO, 0),
  xtb: formatPercent(CFD_LOSS_XTB, 0),
  cnmvShare: formatPercent(CNMV_LOSER_SHARE, 0),
  cnmvLosses: formatNumber(CNMV_LOSSES_MILLIONS),
  cnmvCosts: formatNumber(CNMV_COSTS_MILLIONS),
  cnmvCostShare: formatPercent(CNMV_COSTS_MILLIONS / CNMV_LOSSES_MILLIONS, 0),
})
