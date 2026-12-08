import {
  ACTIVE_HOUSEHOLDS,
  ACTIVE_TRADER_RETURN,
  ANATOMY_ACCOUNT,
  ANATOMY_MEAN,
  ANATOMY_MIN_PULLBACK,
  ANATOMY_PARTS,
  ANATOMY_RISK,
  ANATOMY_STOP_BUFFER,
  ANATOMY_TARGET_R,
  ANATOMY_TAPE,
  BACKTEST_CASES,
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
  EMPTY_PLAN,
  EQUITY_START,
  EXPECTANCY_FIELDS,
  EXPECTANCY_SEED,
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
  MONTHS_PER_YEAR,
  ORDER_HISTORY,
  ORDER_TAPES,
  ORDER_TYPES,
  ORDERS_PER_TRADE,
  PATHS_DRAWN,
  PATHS_SIMULATED,
  PDT_MIN_EQUITY,
  PLAN_FIELDS,
  PLAN_MAX_LENGTH,
  PLAN_MISSING,
  READER_BAR_LABEL,
  REGIME_TAPES,
  REGIMES,
  REVERSION_BAND,
  REVERSION_MEAN,
  REVERSION_STOP,
  RISK_PER_TRADE,
  STOP_LIMIT_OFFSET,
  STRATEGIES,
  STRATEGY_READINGS,
  STYLE_FREQUENCIES,
  TAIWAN_TOP_NET_DAILY,
  TRAPS,
  TREND_FAST,
  TREND_SLOW,
} from '@/app/(es)/estrategias/constants'
import type {
  AnatomyTrade,
  BacktestCase,
  BacktestSummary,
  DrillScore,
  ExpectancyInput,
  ExpectancyResult,
  FrequencyCost,
  FrequencyInput,
  OrderExit,
  OrderFill,
  OrderOutcome,
  OrderType,
  OrderTypeId,
  OrderValues,
  OrderView,
  PlanField,
  PlanFieldId,
  PlanRow,
  RegimeId,
  RuleSignals,
  StrategyId,
  StrategyRun,
  StrategyView,
  TapeRecipe,
  Trade,
  TradingPlan,
  TrapId,
  TrapOption,
} from '@/app/(es)/estrategias/types'
import { CHART_COLORS } from '@/lib/charts/constants'
import type { ChartDatum, ChartSeries } from '@/lib/charts/types'
import type { StatItem } from '@/lib/controls/types'
import { initialValues } from '@/lib/controls/utils'
import type { CompareRow } from '@/lib/course/types'
import {
  formatDollars,
  formatNumber,
  formatPercent,
  formatPrice,
  formatSignedPercent,
} from '@/lib/format/utils'
import { sma } from '@/lib/market/indicators'
import { lowest, Tape } from '@/lib/market/tape'
import type { Bar, Level, Marker, Scenario } from '@/lib/market/types'
import { quantile, seeded } from '@/lib/sim/random'

/* ── shared helpers ── */

const tapes = new Map<TapeRecipe, Bar[]>()

/** Bars of a recipe, built once per recipe so every caller sees the same series. */
export const buildTape = (recipe: TapeRecipe): Bar[] => {
  const cached = tapes.get(recipe)
  if (cached) return cached
  const tape = new Tape(recipe.start, recipe.seed)
  for (const leg of recipe.legs) {
    if (leg.kind === 'to') tape.to(leg.target, leg.bars)
    else if (leg.kind === 'chop') tape.chop(leg.bars, leg.size)
    else tape.bar(leg.spec)
  }
  tapes.set(recipe, tape.bars)
  return tape.bars
}

/** Rounds before signing, so a value that prints as zero never reads "−0". */
export const roundTo = (value: number, digits: number) => {
  const scale = 10 ** digits
  const rounded = Math.round(value * scale) / scale
  return Math.abs(rounded) < 1e-12 ? 0 : rounded
}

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

/** "a, b y c". */
const listOf = (items: string[]) =>
  items.length < 2
    ? items.join('')
    : `${items.slice(0, -1).join(', ')} y ${items[items.length - 1]}`

const above = (high: number | null, low: number | null) =>
  high !== null && low !== null && high > low

const atLeast = (value: number | null, floor: number | null) =>
  value !== null && floor !== null && value >= floor

/* ── styles and the cost of frequency ── */

export const frequencyCost = ({
  trades,
  commission,
  spread,
  account,
  position,
}: FrequencyInput): FrequencyCost => {
  const positionSize = account * position
  const perTrade = ORDERS_PER_TRADE * commission + positionSize * spread
  const tradesPerYear = trades * MONTHS_PER_YEAR
  const perYear = perTrade * tradesPerYear

  return {
    positionSize,
    perTrade,
    perTradeShare: positionSize > 0 ? perTrade / positionSize : 0,
    tradesPerYear,
    perYear,
    hurdle: account > 0 ? perYear / account : 0,
  }
}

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
      label: 'Costo por operación',
      value: formatDollars(cost.perTrade, 2),
      hint: `${formatPercent(cost.perTradeShare, 2)} de la posición`,
    },
    {
      id: 'operaciones',
      label: 'Operaciones al año',
      value: formatNumber(cost.tradesPerYear),
    },
    {
      id: 'al-ano',
      label: 'Costo al año',
      value: formatDollars(cost.perYear),
    },
    {
      id: 'umbral',
      label: 'Rendimiento solo para cubrirlo',
      value: formatPercent(cost.hurdle),
      hint: 'De la cuenta, cada año',
      tone: 'accent',
    },
  ]
}

export const frequencyReading = (input: FrequencyInput) => {
  const cost = frequencyCost(input)
  if (cost.perYear === 0)
    return 'Sin comisión ni diferencial, operar más no cuesta nada en este cálculo. En una plataforma real, cada compra a mercado paga por lo menos el diferencial.'

  return `Con ${plural(input.trades, 'operación', 'operaciones')} al mes, la cuenta paga ${formatDollars(cost.perYear)} al año en comisiones, diferencial y deslizamiento: ${formatPercent(cost.hurdle)} de sus ${formatDollars(input.account)}. La estrategia tiene que ganar eso antes de dejar un dólar, y cada operación necesita un movimiento a favor de ${formatPercent(cost.perTradeShare, 2)} solo para quedar en cero.`
}

export const frequencyCaption = () =>
  `Cada barra aplica su comisión, su diferencial, su cuenta y su tamaño de posición a una frecuencia de ejemplo por estilo, en operaciones al mes: ${listOf(STYLE_FREQUENCIES.map((style) => `${formatNumber(style.trades)} para ${style.label.toLowerCase()}`))}. Esas frecuencias son supuestos para comparar, no estadísticas.`

export const frequencyLabel = (input: FrequencyInput) =>
  `Gráfico de barras: costo anual como porcentaje de la cuenta para posición, swing, intradía, scalping y su ajuste de ${plural(input.trades, 'operación', 'operaciones')} al mes.`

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

/**
 * Applies the written rules of the example to its tape: the peak of the leg
 * up, a pullback of at least ANATOMY_MIN_PULLBACK sessions, then the first
 * close above the previous high.
 */
export const anatomyTrade = (): AnatomyTrade => {
  const bars = buildTape(ANATOMY_TAPE)
  const mean = sma(
    bars.map((bar) => bar.c),
    ANATOMY_MEAN,
  )
  let peakAt = 0
  let triggerAt = -1
  for (let index = 1; index < bars.length - 1 && triggerAt < 0; index++) {
    const isPullback = index - 1 - peakAt >= ANATOMY_MIN_PULLBACK
    const isSetup = above(bars[peakAt].c, mean[peakAt])
    if (isPullback && isSetup && bars[index].c > bars[index - 1].h)
      triggerAt = index
    else if (bars[index].h > bars[peakAt].h) peakAt = index
  }
  const lowAt = lowest(bars, peakAt, triggerAt - 1)
  const entryAt = triggerAt + 1
  const entry = bars[entryAt].o
  const stop = bars[lowAt].l - ANATOMY_STOP_BUFFER
  const risk = entry - stop
  const target = entry + ANATOMY_TARGET_R * risk
  let exitAt = bars.length - 1
  let exit = bars[exitAt].c
  for (let index = entryAt; index < bars.length; index++) {
    const bar = bars[index]
    if (bar.l <= stop) {
      exitAt = index
      exit = Math.min(bar.o, stop)
      break
    }
    if (bar.h >= target) {
      exitAt = index
      exit = Math.max(bar.o, target)
      break
    }
  }

  return {
    peakAt,
    lowAt,
    triggerAt,
    entryAt,
    entry,
    stop,
    target,
    exitAt,
    exit,
    risk,
    shares: Math.floor((ANATOMY_ACCOUNT * ANATOMY_RISK) / risk),
    result: (exit - entry) / risk,
  }
}

export const anatomyScenario = (): Scenario => {
  const bars = buildTape(ANATOMY_TAPE)
  const trade = anatomyTrade()

  return {
    bars,
    focus: [[trade.peakAt, bars.length - 1]],
    lines: [
      {
        label: `Media de ${ANATOMY_MEAN} sesiones`,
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
        label: `Objetivo (${formatR(ANATOMY_TARGET_R, 0)})`,
        tone: 'bull',
        dashed: true,
      },
      { price: trade.entry, label: 'Entrada', tone: 'primary' },
      { price: trade.stop, label: 'Stop', tone: 'bear', dashed: true },
    ],
    markers: [
      { at: trade.peakAt, side: 'over', tone: 'neutral', text: 'Máximo' },
      {
        at: trade.triggerAt,
        side: 'under',
        tone: 'primary',
        text: 'Disparador',
      },
      {
        at: trade.exitAt,
        side: 'over',
        tone: trade.result >= 0 ? 'bull' : 'bear',
        text: trade.result >= 0 ? 'Objetivo' : 'Stop',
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
    mercado: `Una serie de ejemplo de ${plural(bars.length, 'sesión', 'sesiones')}.`,
    setup: `Máximo en la sesión ${sessionOf(trade.peakAt)}; el retroceso toca fondo en la ${sessionOf(trade.lowAt)}.`,
    disparador: `La sesión ${sessionOf(trade.triggerAt)} cierra sobre el máximo anterior. Compra en ${formatPrice(trade.entry)} al abrir la ${sessionOf(trade.entryAt)}.`,
    stop: `${formatPrice(trade.stop)}: ${formatPrice(trade.risk)} por acción bajo la entrada.`,
    salida: `Objetivo en ${formatPrice(trade.target)}. ${trade.result < 0 ? `El stop llegó antes, en la sesión ${sessionOf(trade.exitAt)}.` : `Lo alcanzó en la sesión ${sessionOf(trade.exitAt)}.`}`,
    tamano: `Cuenta de ${formatDollars(ANATOMY_ACCOUNT)}: ${formatDollars(budget)} en riesgo ÷ ${formatPrice(trade.risk)} = ${plural(trade.shares, 'acción', 'acciones')}.`,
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

const priorExtreme = (bars: Bar[], length: number, side: 'h' | 'l') =>
  bars.map((_, index) => {
    if (index < length) return null
    const window = bars.slice(index - length, index).map((bar) => bar[side])
    return side === 'h' ? Math.max(...window) : Math.min(...window)
  })

const trendSignals = (bars: Bar[]): RuleSignals => {
  const closes = bars.map((bar) => bar.c)
  const fast = sma(closes, TREND_FAST)
  const slow = sma(closes, TREND_SLOW)

  return {
    enter: bars.map((_, index) => above(fast[index], slow[index])),
    exit: bars.map((_, index) => above(slow[index], fast[index])),
    stop: null,
    lines: [
      { label: `Media de ${TREND_FAST} sesiones`, tone: 'alt', values: fast },
      {
        label: `Media de ${TREND_SLOW} sesiones`,
        tone: 'neutral',
        values: slow,
      },
    ],
  }
}

const breakoutSignals = (bars: Bar[]): RuleSignals => {
  const ceiling = priorExtreme(bars, BREAKOUT_ENTRY, 'h')
  const floor = priorExtreme(bars, BREAKOUT_EXIT, 'l')

  return {
    enter: bars.map((bar, index) => above(bar.c, ceiling[index])),
    exit: bars.map((bar, index) => above(floor[index], bar.c)),
    stop: null,
    lines: [
      {
        label: `Máximo de las ${BREAKOUT_ENTRY} sesiones anteriores`,
        tone: 'alt',
        values: ceiling,
      },
      {
        label: `Mínimo de las ${BREAKOUT_EXIT} sesiones anteriores`,
        tone: 'neutral',
        values: floor,
        dashed: true,
      },
    ],
  }
}

const reversionSignals = (bars: Bar[]): RuleSignals => {
  const mean = sma(
    bars.map((bar) => bar.c),
    REVERSION_MEAN,
  )
  const band = mean.map((value) =>
    value === null ? null : value * (1 - REVERSION_BAND),
  )

  return {
    enter: bars.map((bar, index) => above(band[index], bar.c)),
    exit: bars.map((bar, index) => atLeast(bar.c, mean[index])),
    stop: REVERSION_STOP,
    lines: [
      {
        label: `Media de ${REVERSION_MEAN} sesiones`,
        tone: 'alt',
        values: mean,
      },
      {
        label: `Media menos ${formatPercent(REVERSION_BAND, 0)}`,
        tone: 'neutral',
        values: band,
        dashed: true,
      },
    ],
  }
}

const RULES: Record<StrategyId, (bars: Bar[]) => RuleSignals> = {
  tendencia: trendSignals,
  ruptura: breakoutSignals,
  reversion: reversionSignals,
}

/**
 * Trades a rule would have taken. Signals are read at a close and acted on at
 * the next open, so the test never uses a price it could not have known.
 */
export const runRule = (bars: Bar[], signals: RuleSignals): Trade[] => {
  const trades: Trade[] = []
  let open: { at: number; price: number } | null = null
  for (let index = 0; index < bars.length - 1; index++) {
    if (!open) {
      if (signals.enter[index])
        open = { at: index + 1, price: bars[index + 1].o }
      continue
    }
    const isStopped =
      signals.stop !== null && bars[index].c <= open.price * (1 - signals.stop)
    if (index >= open.at && (signals.exit[index] || isStopped)) {
      const price = bars[index + 1].o
      trades.push({
        entryAt: open.at,
        exitAt: index + 1,
        entry: open.price,
        exit: price,
        change: price / open.price - 1,
        isOpen: false,
      })
      open = null
    }
  }
  if (open) {
    const last = bars.length - 1
    trades.push({
      entryAt: open.at,
      exitAt: last,
      entry: open.price,
      exit: bars[last].c,
      change: bars[last].c / open.price - 1,
      isOpen: true,
    })
  }
  return trades
}

export const summarizeTrades = (trades: Trade[]): BacktestSummary => {
  const wins = trades.filter((trade) => trade.change > 0).length

  return {
    trades: trades.length,
    wins,
    winRate: trades.length ? wins / trades.length : 0,
    total: trades.reduce((sum, trade) => sum + trade.change, 0),
    worst: trades.length ? Math.min(...trades.map((trade) => trade.change)) : 0,
  }
}

export const runStrategy = (
  strategy: StrategyId,
  regime: RegimeId,
): StrategyRun => {
  const bars = buildTape(REGIME_TAPES[regime])
  const signals = RULES[strategy](bars)
  const trades = runRule(bars, signals)

  return { bars, signals, trades, summary: summarizeTrades(trades) }
}

export const tradeMarkers = (trade: Trade): Marker[] => [
  { at: trade.entryAt, side: 'under', tone: 'primary' },
  ...(trade.isOpen
    ? []
    : [
        {
          at: trade.exitAt,
          side: 'over' as const,
          tone: trade.change > 0 ? ('bull' as const) : ('bear' as const),
        },
      ]),
]

const strategyStats = ({ summary }: StrategyRun): StatItem[] => [
  {
    id: 'operaciones',
    label: 'Operaciones',
    value: formatNumber(summary.trades),
  },
  {
    id: 'aciertos',
    label: 'Aciertos',
    value: summary.trades ? formatPercent(summary.winRate, 0) : '—',
    hint: `${formatNumber(summary.wins)} de ${formatNumber(summary.trades)}`,
  },
  {
    id: 'resultado',
    label: 'Suma de resultados',
    value: formatSignedPercent(roundTo(summary.total, 3)),
    hint: 'Antes de costos',
    tone: summary.total >= 0 ? 'good' : 'bad',
  },
  {
    id: 'peor',
    label: 'Peor operación',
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
    ? ' La última compra sigue abierta y se valora al cierre de la última sesión.'
    : ''
  const view: StrategyView = {
    rule: findStrategy(strategy).rule,
    description: findRegime(regime).description,
    scenario: {
      bars: run.bars,
      lines: run.signals.lines,
      markers: run.trades.flatMap(tradeMarkers),
    },
    stats: strategyStats(run),
    reading: `${STRATEGY_READINGS[strategy][regime]}${openNote}`,
    label: `Gráfico de velas de un mercado en ${findRegime(regime).label.toLowerCase()}, con las compras y ventas de la regla «${findStrategy(strategy).label}»: ${plural(run.summary.trades, 'operación', 'operaciones')}, ${formatNumber(run.summary.wins)} con ganancia.`,
  }
  strategyViews.set(key, view)
  return view
}

/** Counts the prose quotes from the lab, so text and chart never disagree. */
/** Winning trades as a clause that stays grammatical for any count. */
const winsClause = ({ trades, wins }: BacktestSummary) => {
  if (trades === 0) return 'no hubo operaciones'
  if (trades === 1)
    return `la única operación cerró ${wins ? 'con' : 'sin'} ganancia`
  if (wins === 0)
    return `ninguna de las ${formatNumber(trades)} operaciones cerró con ganancia`
  if (wins === trades)
    return `las ${formatNumber(trades)} operaciones cerraron con ganancia`

  return `${formatNumber(wins)} de las ${formatNumber(trades)} operaciones ${wins === 1 ? 'cerró' : 'cerraron'} con ganancia`
}

export const strategyFacts = () => ({
  trendInRange: winsClause(runStrategy('tendencia', 'rango').summary),
  reversionInRange: winsClause(runStrategy('reversion', 'rango').summary),
  reversionInTrend: winsClause(runStrategy('reversion', 'tendencia').summary),
})

/* ── orders ── */

const findOrderType = (id: OrderTypeId): OrderType =>
  ORDER_TYPES.find((type) => type.value === id) ?? ORDER_TYPES[0]

const marketEntry = (bars: Bar[], from: number): OrderFill | null =>
  from < bars.length ? { at: from, price: bars[from].o + HALF_SPREAD } : null

const limitEntry = (
  bars: Bar[],
  from: number,
  limit: number,
): OrderFill | null => {
  for (let index = from; index < bars.length; index++)
    if (bars[index].l <= limit)
      return { at: index, price: Math.min(bars[index].o, limit) }
  return null
}

const stopTrigger = (bars: Bar[], from: number, stop: number) => {
  for (let index = from; index < bars.length; index++)
    if (bars[index].h >= stop) return index
  return null
}

/** A stop becomes a market order: it pays the spread, and a gap if there is one. */
const stopEntry = (bars: Bar[], at: number | null, stop: number) =>
  at === null ? null : { at, price: Math.max(bars[at].o, stop) + HALF_SPREAD }

/** A stop-limit becomes a limit order: it never pays more than its limit, so it may never fill. */
const stopLimitEntry = (
  bars: Bar[],
  at: number | null,
  stop: number,
): OrderFill | null => {
  if (at === null) return null
  const limit = stop + STOP_LIMIT_OFFSET
  const bar = bars[at]
  if (bar.o <= limit)
    return { at, price: Math.min(limit, Math.max(bar.o, stop) + HALF_SPREAD) }
  if (bar.l <= limit) return { at, price: limit }
  return limitEntry(bars, at + 1, limit)
}

/** Stop and target wait together; a session that touches both counts as the stop. */
const bracketExit = (
  bars: Bar[],
  entry: OrderFill,
  stop: number,
  target: number,
): OrderExit | null => {
  for (let index = entry.at; index < bars.length; index++) {
    const bar = bars[index]
    const isLater = index > entry.at
    if (isLater && bar.o <= stop)
      return {
        at: index,
        price: bar.o - HALF_SPREAD,
        reason: 'stop',
        isGap: true,
      }
    if (isLater && bar.o >= target)
      return { at: index, price: bar.o, reason: 'objetivo', isGap: true }
    if (bar.l <= stop)
      return {
        at: index,
        price: stop - HALF_SPREAD,
        reason: 'stop',
        isGap: false,
      }
    if (bar.h >= target)
      return { at: index, price: target, reason: 'objetivo', isGap: false }
  }
  return null
}

export const orderBars = (type: OrderType) => buildTape(ORDER_TAPES[type.tape])

/** What happened to the order over the sessions revealed so far. */
export const simulateOrder = (
  id: OrderTypeId,
  values: OrderValues,
  revealed: number,
): OrderOutcome => {
  const type = findOrderType(id)
  const all = orderBars(type)
  const bars = all.slice(0, Math.min(all.length, ORDER_HISTORY + revealed))
  const lastSeen = all[ORDER_HISTORY - 1].c
  const lastClose = bars[bars.length - 1].c

  if (type.value === 'limite')
    return {
      wanted: values.limite,
      triggeredAt: null,
      entry: limitEntry(bars, ORDER_HISTORY, values.limite),
      exit: null,
      lastClose,
    }

  if (type.value === 'stop' || type.value === 'stop-limite') {
    const stop = type.value === 'stop' ? values.stop : values.stopLimite
    const triggeredAt = stopTrigger(bars, ORDER_HISTORY, stop)
    return {
      wanted: stop,
      triggeredAt,
      entry:
        type.value === 'stop'
          ? stopEntry(bars, triggeredAt, stop)
          : stopLimitEntry(bars, triggeredAt, stop),
      exit: null,
      lastClose,
    }
  }

  const entry = marketEntry(bars, ORDER_HISTORY)
  return {
    wanted: lastSeen,
    triggeredAt: null,
    entry,
    exit:
      type.value === 'bracket' && entry
        ? bracketExit(bars, entry, values.bracketStop, values.bracketTarget)
        : null,
    lastClose,
  }
}

const orderLevels = (
  type: OrderType,
  values: OrderValues,
  lastSeen: number,
): Level[] => {
  if (type.value === 'limite')
    return [
      { price: values.limite, label: 'Límite', tone: 'primary', dashed: true },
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
        label: 'Límite',
        tone: 'neutral',
        dashed: true,
      },
    ]
  if (type.value === 'bracket')
    return [
      {
        price: values.bracketTarget,
        label: 'Objetivo',
        tone: 'bull',
        dashed: true,
      },
      {
        price: values.bracketStop,
        label: 'Stop de pérdida',
        tone: 'bear',
        dashed: true,
      },
    ]
  return [{ price: lastSeen, label: 'Último precio', tone: 'neutral' }]
}

const orderMarkers = (outcome: OrderOutcome): Marker[] => [
  ...(outcome.triggeredAt !== null &&
  (!outcome.entry || outcome.entry.at !== outcome.triggeredAt)
    ? [
        {
          at: outcome.triggeredAt,
          side: 'over' as const,
          tone: 'neutral' as const,
          text: 'Se activa',
        },
      ]
    : []),
  ...(outcome.entry
    ? [
        {
          at: outcome.entry.at,
          side: 'under' as const,
          tone: 'primary' as const,
          text: `Compra ${formatPrice(outcome.entry.price)}`,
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
          text: `Venta ${formatPrice(outcome.exit.price)}`,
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
      label: type.value === 'mercado' ? 'Último precio visto' : 'Precio pedido',
      value: formatPrice(wanted),
    },
    {
      id: 'obtenido',
      label: 'Precio de compra',
      value: entry ? formatPrice(entry.price) : 'Sin ejecutar',
    },
    {
      id: 'diferencia',
      label: 'Diferencia por acción',
      value: entry ? formatSignedPrice(slip) : '—',
      hint: !entry
        ? ''
        : type.value === 'mercado'
          ? slip > 0
            ? 'Más que el último precio visto'
            : 'El último precio visto o menos'
          : slip > 0
            ? 'Pagó más de lo pedido'
            : 'Lo pedido o menos',
      tone: !entry ? 'default' : slip > 0.005 ? 'bad' : 'good',
    },
    {
      id: 'cierre',
      label: 'Último cierre',
      value: formatPrice(lastClose),
      hint: entry
        ? `${formatSignedPrice(lastClose - entry.price)} desde la compra`
        : 'Sin posición',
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
      label: 'Compra a mercado',
      value: entry ? formatPrice(entry.price) : 'Pendiente',
    },
    {
      id: 'riesgo',
      label: 'Riesgo planeado',
      value: entry ? formatPrice(risk) : '—',
      hint: 'Por acción, hasta el stop',
    },
    {
      id: 'venta',
      label: 'Venta',
      value: exit ? formatPrice(exit.price) : entry ? 'Abierta' : '—',
      hint: exit
        ? exit.reason === 'stop'
          ? 'Por el stop'
          : 'En el objetivo'
        : '',
    },
    {
      id: 'resultado',
      label: exit ? 'Resultado por acción' : 'Resultado si cierra hoy',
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
    if (!entry) return 'La orden sale en cuanto abra la próxima sesión.'
    return `Compró en ${formatPrice(entry.price)}, al abrir la sesión siguiente. El último precio visto era ${formatPrice(lastSeen)}: la diferencia es el salto de la apertura más medio diferencial. La orden a mercado asegura que compra; el precio lo pone el mercado.`
  }

  if (type.value === 'limite') {
    if (!entry)
      return `El precio no ha bajado hasta ${formatPrice(wanted)}. La orden sigue esperando y puede que nunca se ejecute.`
    return `Compró en ${formatPrice(entry.price)}, el límite o un precio mejor. A cambio, dependía de que el precio bajara hasta ahí; si no baja, la orden se queda sin ejecutar.`
  }

  if (triggeredAt === null)
    return `El precio no ha llegado a ${formatPrice(wanted)}. La orden espera sin hacer nada.`

  const open = bars[triggeredAt].o
  const isGap = open > wanted
  if (type.value === 'stop') {
    if (!entry) return ''
    return isGap
      ? `La sesión ${sessionOf(triggeredAt)} abrió en ${formatPrice(open)}, por encima del stop: hubo un hueco. La orden se convirtió en orden a mercado y compró en ${formatPrice(entry.price)}, ${formatPrice(entry.price - wanted)} más caro por acción de lo pedido.`
      : `El precio tocó ${formatPrice(wanted)} y la orden compró en ${formatPrice(entry.price)}. La diferencia es medio diferencial, porque el stop se ejecuta como orden a mercado.`
  }

  const limit = wanted + STOP_LIMIT_OFFSET
  if (!entry)
    return `La sesión ${sessionOf(triggeredAt)} abrió en ${formatPrice(open)}, por encima del límite de ${formatPrice(limit)}. La orden se activó pero no se ejecuta mientras el precio no vuelva al límite: no hay compra, y la ruptura sigue sin usted.`
  return `La orden se activó en ${formatPrice(wanted)} y compró en ${formatPrice(entry.price)}, sin pasar del límite de ${formatPrice(limit)}.`
}

const bracketReading = (
  values: OrderValues,
  outcome: OrderOutcome,
  bars: Bar[],
): string => {
  const { entry, exit } = outcome
  if (!entry) return 'La compra sale en cuanto abra la próxima sesión.'
  const risk = entry.price - values.bracketStop

  if (!exit)
    return `Compró en ${formatPrice(entry.price)}. El stop de pérdida en ${formatPrice(values.bracketStop)} y el objetivo en ${formatPrice(values.bracketTarget)} esperan; el que se ejecute primero cancela al otro.`

  const result = exit.price - entry.price
  if (exit.reason === 'objetivo')
    return `El precio llegó al objetivo: venta en ${formatPrice(exit.price)}, ${formatSignedPrice(result)} por acción (${formatR(result / risk, 1)}), y el stop se canceló.`

  if (exit.isGap)
    return `La sesión ${sessionOf(exit.at - 1)} cerró en ${formatPrice(bars[exit.at - 1].c)} y la siguiente abrió en ${formatPrice(bars[exit.at].o)}, por debajo del stop. La venta salió en ${formatPrice(exit.price)}: ${formatSignedPrice(result)} por acción, ${formatR(result / risk, 1)} cuando el plan arriesgaba 1R (${formatPrice(risk)}).`

  return `El precio tocó el stop: venta en ${formatPrice(exit.price)}, ${formatSignedPrice(result)} por acción (${formatR(result / risk, 1)}). Es la pérdida que el plan había aceptado, más medio diferencial.`
}

export const orderCaption = () =>
  `Datos de ejemplo. Una compra a mercado paga ${formatPrice(HALF_SPREAD)} por acción sobre el precio disponible, la mitad del diferencial, y una venta a mercado recibe ${formatPrice(HALF_SPREAD)} menos. La stop-límite deja su límite ${formatPrice(STOP_LIMIT_OFFSET)} por encima del stop. Si una sesión toca el stop y el objetivo, el simulador cuenta el stop.`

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
      ? 'La orden está puesta y el mercado todavía no se ha movido. Avance una sesión para ver qué pasa.'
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
    label: `Gráfico de velas con una orden ${type.label.toLowerCase()}: ${plural(shown, 'sesión', 'sesiones')} después de enviarla. ${reading}`,
    total,
    progress: `${formatNumber(shown)} de ${formatNumber(total)} sesiones`,
  }
}

/* ── expectancy ── */

/** Average result per trade, in R, after the cost of each trade. */
export const expectancyPerTrade = ({
  winRate,
  avgWin,
  avgLoss,
  cost,
}: Pick<ExpectancyInput, 'winRate' | 'avgWin' | 'avgLoss' | 'cost'>) =>
  winRate * avgWin - (1 - winRate) * avgLoss - cost

/** Win rate at which the expectancy is zero. */
export const breakevenRate = (avgWin: number, avgLoss: number, cost: number) =>
  (avgLoss + cost) / (avgWin + avgLoss)

/** One account risking RISK_PER_TRADE of its value on each trade. */
const equityRun = (input: ExpectancyInput, path: number) => {
  const random = seeded(EXPECTANCY_SEED + path * 7919)
  const win = 1 + RISK_PER_TRADE * (input.avgWin - input.cost)
  const loss = 1 - RISK_PER_TRADE * (input.avgLoss + input.cost)
  const values = [EQUITY_START]
  let equity = EQUITY_START
  for (let trade = 0; trade < input.trades; trade++) {
    equity *= random() < input.winRate ? win : loss
    values.push(equity)
  }
  return values
}

export const expectancyResult = (input: ExpectancyInput): ExpectancyResult => {
  const finals = Array.from({ length: PATHS_SIMULATED }, (_, path) => {
    const values = equityRun(input, path)
    return { path, final: values[values.length - 1] }
  }).sort((a, b) => a.final - b.final)
  const below = finals.filter((run) => run.final < EQUITY_START).length
  const drawn = Array.from({ length: PATHS_DRAWN }, (_, slot) => {
    const at = Math.round(((slot + 0.5) / PATHS_DRAWN) * (PATHS_SIMULATED - 1))
    const run = finals[at]
    return {
      key: `p${slot}`,
      percentile: Math.round(((slot + 0.5) / PATHS_DRAWN) * 100),
      final: run.final,
      values: equityRun(input, run.path),
    }
  })

  return {
    net: expectancyPerTrade(input),
    breakeven: breakevenRate(input.avgWin, input.avgLoss, input.cost),
    breakevenNoCost: breakevenRate(input.avgWin, input.avgLoss, 0),
    below,
    belowShare: below / PATHS_SIMULATED,
    median: quantile(
      finals.map((run) => run.final),
      0.5,
    ),
    data: Array.from({ length: input.trades + 1 }, (_, trade) => ({
      trade,
      ...Object.fromEntries(drawn.map((run) => [run.key, run.values[trade]])),
    })),
    series: drawn.map((run): ChartSeries => ({
      key: run.key,
      label: `Percentil ${run.percentile}`,
      color: run.final >= EQUITY_START ? 'bull' : 'bear',
    })),
  }
}

export const expectancyStats = (
  input: ExpectancyInput,
  result: ExpectancyResult,
): StatItem[] => [
  {
    id: 'esperanza',
    label: 'Esperanza por operación',
    value: formatR(result.net),
    hint: 'Después de costos',
    tone: result.net > 0 ? 'good' : 'bad',
  },
  {
    id: 'equilibrio',
    label: 'Aciertos para quedar en cero',
    value: formatPercent(Math.min(result.breakeven, 1)),
    hint: `Sin costos: ${formatPercent(result.breakevenNoCost)}`,
    tone: input.winRate >= result.breakeven ? 'default' : 'bad',
  },
  {
    id: 'abajo',
    label: 'Cuentas que terminan abajo',
    value: formatPercent(result.belowShare, 0),
    hint: `${formatNumber(result.below)} de ${formatNumber(PATHS_SIMULATED)}`,
    tone: result.belowShare > 0.5 ? 'bad' : 'default',
  },
  {
    id: 'mediana',
    label: 'Cuenta mediana al final',
    value: formatNumber(result.median),
    hint: `Empezó en ${formatNumber(EQUITY_START)}`,
  },
]

export const expectancyReading = (
  input: ExpectancyInput,
  result: ExpectancyResult,
) => {
  const net = roundTo(result.net, 2)
  const share = formatPercent(result.belowShare, 0)
  const after = `después de ${plural(input.trades, 'operación', 'operaciones')}`
  const setup = `Con ${formatPercent(input.winRate, 0)} de aciertos, ganancias de ${formatNumber(input.avgWin, 1)}R y pérdidas de ${formatNumber(input.avgLoss, 1)}R, la regla deja ${formatR(result.net)} por operación después de un costo de ${formatNumber(input.cost, 2)}R.`

  if (net < 0)
    return `${setup} Con esperanza negativa, cada operación aleja un poco más a la cuenta de donde empezó: ${share} de las cuentas simuladas termina abajo ${after}. Para quedar en cero haría falta acertar ${formatPercent(Math.min(result.breakeven, 1))} de las veces.`
  if (net === 0)
    return `${setup} Con esperanza cero, el resultado de cada cuenta depende solo del orden en que lleguen aciertos y fallos: ${share} de las cuentas simuladas termina abajo ${after}.`
  if (result.below === 0)
    return `${setup} Ninguna de las ${formatNumber(PATHS_SIMULATED)} cuentas simuladas termina abajo ${after}. Ese resultado depende de que los aciertos y los tamaños de este ajuste se mantengan, y eso es un supuesto suyo.`
  return `${setup} Aun así, ${share} de las cuentas simuladas termina por debajo de donde empezó ${after}: con la misma regla, el orden de las rachas cambia el resultado.`
}

export const expectancyCaption = () =>
  `Datos de ejemplo, de una simulación con números aleatorios fijos: ${formatNumber(PATHS_SIMULATED)} cuentas aplican la misma regla, cada una con su propio orden de aciertos y fallos, y arriesgan ${formatPercent(RISK_PER_TRADE, 0)} de su valor en cada operación. El gráfico dibuja ${formatNumber(PATHS_DRAWN)}, repartidas del peor resultado al mejor: en verde las que terminan arriba de ${formatNumber(EQUITY_START)} y en rojo las que terminan abajo. Los aciertos y los tamaños son supuestos suyos, no una predicción.`

export const expectancyLabel = (input: ExpectancyInput) =>
  `Gráfico de líneas: diez cuentas simuladas de ${plural(input.trades, 'operación', 'operaciones')}, desde ${formatNumber(EQUITY_START)}, ordenadas por su resultado final.`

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
    below: formatPercent(expectancyResult(example).belowShare, 0),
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

export const scoreAnswer = (score: DrillScore, isRight: boolean) => ({
  right: score.right + (isRight ? 1 : 0),
  total: score.total + 1,
  streak: isRight ? score.streak + 1 : 0,
})

export const trapStats = (score: DrillScore, turn: number): StatItem[] => [
  {
    id: 'caso',
    label: 'Caso',
    value: `${formatNumber(((turn - 1) % BACKTEST_CASES.length) + 1)} de ${formatNumber(BACKTEST_CASES.length)}`,
  },
  {
    id: 'aciertos',
    label: 'Aciertos',
    value: `${formatNumber(score.right)} de ${formatNumber(score.total)}`,
  },
  {
    id: 'racha',
    label: 'Racha',
    value: formatNumber(score.streak),
    tone: score.streak >= 3 ? 'good' : 'default',
  },
]

export const trapFeedback = (round: BacktestCase, picked: TrapId | null) => {
  if (picked === null) return ''
  return picked === round.trap
    ? `Correcto. ${round.explanation}`
    : `Es «${trapName(round.trap)}». ${round.explanation}`
}

/** Chance that a rule with no edge wins at least `wins` of `trades`. */
export const luckChance = (trades: number, wins: number, rate: number) => {
  let total = 0
  let ways = 1
  for (let count = 0; count <= trades; count++) {
    if (count >= wins)
      total += ways * rate ** count * (1 - rate) ** (trades - count)
    ways = (ways * (trades - count)) / (count + 1)
  }
  return total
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

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

/** Whatever localStorage held, reduced to the seven text answers. */
export const normalizePlan = (stored: unknown): TradingPlan => {
  const record = isRecord(stored) ? stored : {}

  return PLAN_FIELDS.reduce<TradingPlan>(
    (plan, field) => {
      const value = record[field.id]
      return {
        ...plan,
        [field.id]:
          typeof value === 'string' ? value.slice(0, PLAN_MAX_LENGTH) : '',
      }
    },
    { ...EMPTY_PLAN },
  )
}

export const updatePlan = (
  plan: TradingPlan,
  id: PlanFieldId,
  text: string,
): TradingPlan => ({ ...plan, [id]: text.slice(0, PLAN_MAX_LENGTH) })

export const isWritten = (text: string) => text.trim() !== ''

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

export const planCount = (plan: TradingPlan) =>
  PLAN_FIELDS.filter((field) => isWritten(plan[field.id])).length

export const planProgress = (plan: TradingPlan) =>
  `${formatNumber(planCount(plan))} de ${formatNumber(PLAN_FIELDS.length)} partes escritas`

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
