import {
  BANK_RATES,
  BEHAVIOUR_GAP,
  BREAKOUT_FIELDS,
  BREAKOUT_GAP,
  BREAKOUT_SERIES,
  BREAKOUT_WICK,
  CENTURY_MIX,
  CRASH_MONTHS,
  ESTATE_THRESHOLD,
  FUNDS,
  KMLM_DISTRIBUTION,
  LIVE_RECORD,
  LOOKBACKS,
  MAN_DISPERSION_POINTS,
  MOMENTUM_RULES,
  MTUM_YEARS,
  MTUM_YTD_DATE,
  RANKER_ASSETS,
  RANKER_MONTHS,
  RANKER_NOISE,
  RANKER_PHASE_ENDS,
  RANKER_SEED,
  RANKER_START,
  RANKER_TOP,
  SESSIONS_PER_YEAR,
  SG_TREND_2026_DATE,
  SG_TREND_H1_2025,
  SG_TREND_H1_2025_DATE,
  SG_TREND_NOVEMBER_2026,
  VOLATILITY_FIELDS,
  VOLATILITY_PHASES,
  VOLATILITY_SEED,
  VOLATILITY_START,
  VOLATILITY_WARMUP,
} from '@/app/(es)/tendencia-y-momentum/constants'
import type {
  BreakoutFieldId,
  BreakoutRun,
  BreakoutSeriesId,
  BreakoutSummary,
  BreakoutTrade,
  BreakoutView,
  Fund,
  FundId,
  LookbackId,
  MixStats,
  MomentumRuleId,
  PathStats,
  PeriodResult,
  RankedAsset,
  RankerView,
  VolatilityFieldId,
  VolatilityRun,
  VolatilityView,
} from '@/app/(es)/tendencia-y-momentum/types'
import { CHART_COLORS } from '@/lib/charts/constants'
import type { ChartDatum } from '@/lib/charts/types'
import { signFill } from '@/lib/charts/utils'
import type { StatItem } from '@/lib/controls/types'
import type { CompareColumn, CompareRow } from '@/lib/course/types'
import { deviation, maxDrawdown, mean } from '@/lib/finance/utils'
import {
  formatDate,
  formatDollars,
  formatMultiple,
  formatNumber,
  formatPercent,
  formatSignedPercent,
} from '@/lib/format/utils'
import type { Bar, Marker, Scenario } from '@/lib/market/types'
import { gaussian, seeded } from '@/lib/sim/random'

/* ── shared helpers ── */

/** Rounds before formatting, so a value that prints as zero never reads "−0". */
export const roundTo = (value: number, digits: number) => {
  const scale = 10 ** digits
  const rounded = Math.round(value * scale) / scale
  return Math.abs(rounded) < 1e-12 ? 0 : rounded
}

const percent = (value: number, digits = 1) =>
  formatPercent(roundTo(value, digits + 2), digits)

const signed = (value: number, digits = 1) =>
  formatSignedPercent(roundTo(value, digits + 2), digits)

const plural = (count: number, one: string, many: string) =>
  `${formatNumber(count)} ${count === 1 ? one : many}`

/** "a, b y c". */
const listOf = (items: string[]) =>
  items.length < 2
    ? (items[0] ?? '')
    : `${items.slice(0, -1).join(', ')} y ${items[items.length - 1]}`

export const periodData = (periods: PeriodResult[]): ChartDatum[] =>
  signFill(
    periods.map((period) => ({
      periodo: period.label,
      resultado: period.value,
    })),
    'resultado',
  )

/** "cerca de " for a figure from a secondary source or given rounded. */
const about = (period: PeriodResult) =>
  period.isApproximate ? 'cerca de ' : ''

const periodList = (periods: PeriodResult[]) =>
  periods.map(
    (period) =>
      `${period.label}: ${about(period)}${signed(period.value, period.digits ?? 2)}`,
  )

/* ── momentum ranker ── */

const rankerCache = new Map<string, number[][]>()

/** Twelve months of prices for each example asset, one seed per asset. */
export const rankerPaths = () => {
  const cached = rankerCache.get('paths')
  if (cached) return cached
  const paths = RANKER_ASSETS.map((asset, position) => {
    const random = seeded(RANKER_SEED * 100 + position)
    const prices = [RANKER_START]
    for (let month = 1; month <= RANKER_MONTHS; month++) {
      const phase = RANKER_PHASE_ENDS.findIndex((end) => month <= end)
      prices.push(
        prices[month - 1] *
          (1 + asset.drifts[phase] + RANKER_NOISE * gaussian(random)),
      )
    }
    return prices
  })
  rankerCache.set('paths', paths)
  return paths
}

/** The six assets ordered by their return over the lookback, best first. */
export const rankAssets = (lookback: LookbackId): RankedAsset[] => {
  const months = Number(lookback)
  const changes = rankerPaths().map(
    (prices) => prices[RANKER_MONTHS] / prices[RANKER_MONTHS - months] - 1,
  )
  const order = [...changes].sort((a, b) => b - a)

  return RANKER_ASSETS.map((asset, position) => {
    const change = changes[position]
    const rank = order.indexOf(change) + 1
    return {
      id: asset.id,
      label: asset.label,
      change,
      rank,
      bySeries: change > 0,
      byCross: rank <= RANKER_TOP,
    }
  }).sort((a, b) => a.rank - b.rank)
}

const findLookback = (id: LookbackId) =>
  LOOKBACKS.find((option) => option.value === id) ?? LOOKBACKS[0]

const findRule = (id: MomentumRuleId) =>
  MOMENTUM_RULES.find((rule) => rule.value === id) ?? MOMENTUM_RULES[0]

export const holds = (asset: RankedAsset, rule: MomentumRuleId) =>
  rule === 'serie' ? asset.bySeries : asset.byCross

/** The series rule splits the account in sixths; the cross rule in halves. */
export const slice = (rule: MomentumRuleId) =>
  rule === 'serie' ? 1 / RANKER_ASSETS.length : 1 / RANKER_TOP

const labelsOf = (assets: RankedAsset[]) =>
  listOf(assets.map((asset) => asset.label))

/** Small counts read better in words. */
const COUNT_WORDS = ['ninguno', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis']

const countWord = (count: number) => COUNT_WORDS[count] ?? formatNumber(count)

const seriesReading = (ranked: RankedAsset[], months: string) => {
  const rising = ranked.filter((asset) => asset.bySeries)
  const top = ranked.filter((asset) => asset.byCross)
  if (rising.length === 0)
    return `En los últimos ${months} bajaron los seis activos. La regla contra su propio pasado no compra ninguno y deja la cuenta en efectivo. La regla contra los demás compraría de todos modos ${labelsOf(top)}, los dos que bajaron menos.`
  const count =
    rising.length === 1
      ? `De los seis activos solo subió ${labelsOf(rising)}`
      : rising.length === ranked.length
        ? 'Subieron los seis activos'
        : `De los seis activos subieron ${countWord(rising.length)}: ${labelsOf(rising)}`
  const cash = 1 - rising.length * slice('serie')
  const buys =
    rising.length === 1
      ? 'lo compra con un sexto de la cuenta'
      : 'los compra con un sexto de la cuenta cada uno'

  return `${count}. La regla contra su propio pasado ${buys}${cash > 0 ? ` y deja ${percent(cash, 0)} en efectivo` : ''}. La regla contra los demás compraría ${labelsOf(top)}.`
}

const crossReading = (ranked: RankedAsset[], months: string) => {
  const rising = ranked.filter((asset) => asset.bySeries)
  const top = ranked.filter((asset) => asset.byCross)
  const falling = top.filter((asset) => asset.change <= 0)
  const opening = `La regla contra los demás compra ${labelsOf(top)}, los dos primeros del orden, con la mitad de la cuenta cada uno.`
  if (falling.length === top.length)
    return `${opening} Los dos bajaron en los últimos ${months}: la regla compra los que bajaron menos. La regla contra su propio pasado dejaría toda la cuenta en efectivo.`
  if (falling.length > 0)
    return `${opening} ${labelsOf(falling)} bajó ${percent(-falling[0].change)} y aun así entra, porque quedó entre los primeros. La regla contra su propio pasado compraría solo ${labelsOf(rising)}.`

  return `${opening} Los dos subieron en los últimos ${months}. La regla contra su propio pasado compraría ${labelsOf(rising)}.`
}

const rankerStats = (held: RankedAsset[], rule: MomentumRuleId): StatItem[] => {
  const invested = held.length * slice(rule)
  const average = held.length ? mean(held.map((asset) => asset.change)) : null
  const worst = held.length
    ? Math.min(...held.map((asset) => asset.change))
    : null

  return [
    {
      id: 'compra',
      label: 'Activos que compra',
      value: `${formatNumber(held.length)} de ${formatNumber(RANKER_ASSETS.length)}`,
    },
    {
      id: 'invertido',
      label: 'Parte de la cuenta invertida',
      value: percent(invested, 0),
      hint:
        invested < 1
          ? `${percent(1 - invested, 0)} en efectivo`
          : 'Nada en efectivo',
    },
    {
      id: 'promedio',
      label: 'Promedio de lo que compra',
      value: average === null ? '—' : signed(average),
      hint: average === null ? 'No compra nada' : 'Rendimiento en el periodo',
      tone: average === null ? 'default' : average >= 0 ? 'good' : 'bad',
    },
    {
      id: 'peor',
      label: 'Peor de lo que compra',
      value: worst === null ? '—' : signed(worst),
      tone: worst === null ? 'default' : worst >= 0 ? 'good' : 'bad',
    },
  ]
}

/** Both momentum rules on the same six assets, seen through the chosen one. */
export const rankerView = (
  lookback: LookbackId,
  rule: MomentumRuleId,
): RankerView => {
  const ranked = rankAssets(lookback)
  const months = findLookback(lookback).label
  const held = ranked.filter((asset) => holds(asset, rule))

  return {
    data: ranked.map((asset) => ({
      activo: asset.label,
      cambio: asset.change,
      fill: holds(asset, rule) ? CHART_COLORS.signal : CHART_COLORS.muted,
    })),
    columns: [
      { id: 'cambio', label: `Rendimiento en ${months}` },
      { id: 'serie', label: 'Contra su pasado' },
      { id: 'transversal', label: 'Contra los demás' },
    ],
    rows: ranked.map((asset) => ({
      id: asset.id,
      label: `Activo ${asset.label}`,
      cells: {
        cambio: signed(asset.change),
        serie: asset.bySeries ? 'Compra' : 'No compra',
        transversal: `${asset.byCross ? 'Compra' : 'No compra'} (${formatNumber(asset.rank)}.º)`,
      },
    })),
    stats: rankerStats(held, rule),
    reading:
      rule === 'serie'
        ? seriesReading(ranked, months)
        : crossReading(ranked, months),
    label: `Gráfico de barras con el rendimiento de seis activos de ejemplo en los últimos ${months}, de mayor a menor: ${ranked.map((asset) => `${asset.label}, ${signed(asset.change)}`).join('; ')}. La regla ${findRule(rule).name} ${held.length ? `compra ${labelsOf(held)}` : 'no compra ninguno'}.`,
  }
}

/* ── breakout simulator ── */

const breakoutTapes = new Map<BreakoutSeriesId, Bar[]>()
const breakoutViews = new Map<string, BreakoutView>()

const findBreakoutSeries = (id: BreakoutSeriesId) =>
  BREAKOUT_SERIES.find((series) => series.value === id) ?? BREAKOUT_SERIES[0]

const toCents = (value: number) => Math.round(value * 100) / 100

/**
 * One example series: a random change per session, segment by segment, with
 * an optional pull back towards the starting price. Opens and wicks get their
 * own draws so the candles look like sessions.
 */
export const breakoutBars = (id: BreakoutSeriesId): Bar[] => {
  const cached = breakoutTapes.get(id)
  if (cached) return cached
  const series = findBreakoutSeries(id)
  const random = seeded(series.seed)
  const bars: Bar[] = []
  let close = series.start
  for (const segment of series.segments)
    for (let step = 0; step < segment.bars; step++) {
      const shock = gaussian(random)
      const pull = series.pull * Math.log(series.start / close)
      const next = close * (1 + segment.drift + pull + segment.vol * shock)
      const open = close * (1 + BREAKOUT_GAP * segment.vol * gaussian(random))
      const high =
        Math.max(open, next) *
        (1 + Math.abs(BREAKOUT_WICK * segment.vol * gaussian(random)))
      const low =
        Math.min(open, next) *
        (1 - Math.abs(BREAKOUT_WICK * segment.vol * gaussian(random)))
      bars.push({
        o: toCents(open),
        h: toCents(high),
        l: toCents(low),
        c: toCents(next),
        v: Math.round(1000 * (1 + Math.abs(shock))),
      })
      close = next
    }
  breakoutTapes.set(id, bars)
  return bars
}

/** Highest or lowest close of the `length` sessions before each one. */
const priorCloses = (bars: Bar[], length: number, side: 'max' | 'min') =>
  bars.map((_, index) => {
    if (index < length) return null
    const window = bars.slice(index - length, index).map((bar) => bar.c)
    return side === 'max' ? Math.max(...window) : Math.min(...window)
  })

export const summarizeBreakout = (trades: BreakoutTrade[]): BreakoutSummary => {
  const changes = trades.map((trade) => trade.change)
  const wins = changes.filter((change) => change > 0)
  const losses = changes.filter((change) => change <= 0)
  const avgWin = mean(wins)
  const avgLoss = losses.length ? -mean(losses) : 0

  return {
    trades: trades.length,
    wins: wins.length,
    winRate: trades.length ? wins.length / trades.length : 0,
    avgWin,
    avgLoss,
    payoff: wins.length && avgLoss > 0 ? avgWin / avgLoss : null,
    growth: changes.reduce((growth, change) => growth * (1 + change), 1) - 1,
    best: changes.length ? Math.max(...changes) : 0,
    worst: changes.length ? Math.min(...changes) : 0,
  }
}

/**
 * Buys at the next open after a close above the highest close of the last
 * `entry` sessions, and sells at the next open after a close below the lowest
 * close of the last `exit` sessions. That floor rises with the price, so it
 * works as a trailing stop. Long only, the whole account per trade.
 */
export const runBreakout = (
  id: BreakoutSeriesId,
  entry: number,
  exit: number,
): BreakoutRun => {
  const bars = breakoutBars(id)
  const ceiling = priorCloses(bars, entry, 'max')
  const floor = priorCloses(bars, exit, 'min')
  const trades: BreakoutTrade[] = []
  let open: { at: number; price: number } | null = null

  for (let index = 0; index < bars.length - 1; index++) {
    const close = bars[index].c
    if (!open) {
      const top = ceiling[index]
      if (top !== null && close > top)
        open = { at: index + 1, price: bars[index + 1].o }
      continue
    }
    const bottom = floor[index]
    if (bottom !== null && close < bottom) {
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

  return { bars, ceiling, floor, trades, summary: summarizeBreakout(trades) }
}

/** Buying at the first open and holding to the last close. */
export const holdChange = (id: BreakoutSeriesId) => {
  const bars = breakoutBars(id)
  return bars[bars.length - 1].c / bars[0].o - 1
}

export const tradeMarkers = (trade: BreakoutTrade): Marker[] => {
  const entry: Marker = { at: trade.entryAt, side: 'under', tone: 'primary' }
  if (trade.isOpen) return [entry]
  const exit: Marker = {
    at: trade.exitAt,
    side: 'over',
    tone: trade.change > 0 ? 'bull' : 'bear',
  }
  return [entry, exit]
}

const tallyClause = ({ trades, wins }: BreakoutSummary) => {
  if (trades === 1)
    return `hizo una sola operación y la ${wins ? 'ganó' : 'perdió'}`
  if (wins === 0) return `perdió en sus ${formatNumber(trades)} operaciones`
  if (wins === trades) return `ganó en sus ${formatNumber(trades)} operaciones`
  return `acertó ${formatNumber(wins)} de ${formatNumber(trades)} operaciones`
}

const resultClause = (growth: number) => {
  if (roundTo(growth, 3) === 0) return 'quedó igual'
  return growth > 0 ? `ganó ${percent(growth)}` : `perdió ${percent(-growth)}`
}

const breakoutReading = (run: BreakoutRun, hold: number) => {
  const { summary, trades } = run
  if (summary.trades === 0)
    return 'Con este canal de entrada, el precio nunca cerró por encima del techo y la regla no operó.'
  const despite = summary.winRate < 0.5 && summary.growth > 0 ? 'aun así ' : ''
  const ratio =
    summary.payoff === null
      ? ''
      : ` La ganancia media fue ${formatNumber(summary.payoff, 1)} veces la pérdida media.`
  const versus =
    summary.growth >= hold
      ? 'la regla se quedó afuera de las caídas.'
      : summary.growth > 0
        ? 'la regla entró tarde a cada subida y devolvió una parte antes de salir.'
        : 'sin subidas largas, cada señal falsa dejó una pérdida chica y no hubo ganancias grandes que las pagaran.'
  const openNote = trades[trades.length - 1]?.isOpen
    ? ' La última compra sigue abierta y se valora al cierre de la última sesión.'
    : ''

  return `La regla ${tallyClause(summary)} y ${despite}${resultClause(summary.growth)} en total, antes de costos.${ratio} Comprar y mantener dio ${signed(hold)}: ${versus}${openNote}`
}

const payoffHint = (summary: BreakoutSummary) => {
  if (summary.trades === 0) return 'Sin operaciones'
  if (summary.wins === 0) return 'Ninguna operación ganó'
  if (summary.wins === summary.trades) return 'Ninguna operación perdió'
  return `${signed(summary.avgWin)} contra ${signed(-summary.avgLoss)}`
}

const breakoutStats = (summary: BreakoutSummary, hold: number): StatItem[] => [
  {
    id: 'aciertos',
    label: 'Aciertos',
    value: summary.trades ? percent(summary.winRate, 0) : '—',
    hint: `${formatNumber(summary.wins)} de ${plural(summary.trades, 'operación', 'operaciones')}`,
  },
  {
    id: 'proporcion',
    label: 'Ganancia media ÷ pérdida media',
    value: summary.payoff === null ? '—' : formatMultiple(summary.payoff),
    hint: payoffHint(summary),
  },
  {
    id: 'resultado',
    label: 'Resultado de la regla',
    value: signed(summary.growth),
    hint: 'Compuesto, antes de costos',
    tone: summary.growth >= 0 ? 'good' : 'bad',
  },
  {
    id: 'mantener',
    label: 'Comprar y mantener',
    value: signed(hold),
    hint: 'De la primera apertura al último cierre',
  },
]

/** Chart, trades and figures for one series and one pair of channels. */
export const breakoutView = (
  id: BreakoutSeriesId,
  entry: number,
  exit: number,
): BreakoutView => {
  const key = `${id}-${entry}-${exit}`
  const cached = breakoutViews.get(key)
  if (cached) return cached
  const series = findBreakoutSeries(id)
  const run = runBreakout(id, entry, exit)
  const hold = holdChange(id)
  const scenario: Scenario = {
    bars: run.bars,
    lines: [
      {
        label: `Techo: cierre más alto de las ${formatNumber(entry)} sesiones anteriores`,
        tone: 'alt',
        values: run.ceiling,
      },
      {
        label: `Piso: cierre más bajo de las ${formatNumber(exit)} sesiones anteriores`,
        tone: 'neutral',
        values: run.floor,
        dashed: true,
      },
    ],
    markers: run.trades.flatMap(tradeMarkers),
  }
  const view: BreakoutView = {
    scenario,
    tradeData: signFill(
      run.trades.map((trade, index) => ({
        operacion: formatNumber(index + 1),
        resultado: trade.change,
      })),
      'resultado',
    ),
    stats: breakoutStats(run.summary, hold),
    reading: breakoutReading(run, hold),
    label: `Gráfico de velas de una serie de ejemplo ${series.label.toLowerCase()}, de ${formatNumber(run.bars.length)} sesiones, con el techo del canal de ${formatNumber(entry)} sesiones, el piso de ${formatNumber(exit)} y las compras y ventas de la regla: ${plural(run.summary.trades, 'operación', 'operaciones')}, ${formatNumber(run.summary.wins)} con ganancia.`,
    tradeLabel: run.trades.length
      ? `Gráfico de barras con el resultado de cada operación, en orden: ${run.trades.map((trade) => signed(trade.change)).join('; ')}.`
      : 'Gráfico de barras vacío: la regla no hizo operaciones.',
    description: series.description,
  }
  breakoutViews.set(key, view)
  return view
}

export const fieldOf = <Id extends string>(
  fields: { id: Id; initial: number; max: number }[],
  id: Id,
) => fields.find((field) => field.id === id) ?? fields[0]

/** Results at the initial channels, for the prose around the simulator. */
export const breakoutFacts = () => {
  const entry = fieldOf<BreakoutFieldId>(BREAKOUT_FIELDS, 'entry').initial
  const exit = fieldOf<BreakoutFieldId>(BREAKOUT_FIELDS, 'exit').initial
  const trend = runBreakout('tendencia', entry, exit).summary
  const range = runBreakout('rango', entry, exit).summary

  return {
    entry: formatNumber(entry),
    exit: formatNumber(exit),
    trendTally: tallyClause(trend),
    trendResult: resultClause(trend.growth),
    trendPayoff: trend.payoff === null ? '—' : formatNumber(trend.payoff, 1),
    trendHold: signed(holdChange('tendencia')),
    rangeTally: tallyClause(range),
    rangeResult: resultClause(range.growth),
    rangeHold: signed(holdChange('rango')),
  }
}

/* ── volatility lab ── */

const volatilityCache = new Map<string, number[]>()

/** Daily returns: a calm warm-up, so every window has history, then the phases. */
export const volatilityReturns = () => {
  const cached = volatilityCache.get('returns')
  if (cached) return cached
  const random = seeded(VOLATILITY_SEED)
  const phases = [
    { ...VOLATILITY_PHASES[0], sessions: VOLATILITY_WARMUP },
    ...VOLATILITY_PHASES,
  ]
  const returns = phases.flatMap((phase) =>
    Array.from(
      { length: phase.sessions },
      () =>
        phase.drift / SESSIONS_PER_YEAR +
        (phase.vol / Math.sqrt(SESSIONS_PER_YEAR)) * gaussian(random),
    ),
  )
  volatilityCache.set('returns', returns)
  return returns
}

/**
 * Each session holds target ÷ volatility of the previous `window` sessions,
 * capped at the whole account. The fixed account is always fully invested.
 */
export const runVolatility = (
  target: number,
  window: number,
): VolatilityRun => {
  const returns = volatilityReturns()
  const shown = returns.slice(VOLATILITY_WARMUP)
  const weights = shown.map((_, offset) => {
    const at = offset + VOLATILITY_WARMUP
    const measured =
      deviation(returns.slice(Math.max(0, at - window), at)) *
      Math.sqrt(SESSIONS_PER_YEAR)
    return measured > 0 ? Math.min(1, target / measured) : 1
  })
  const fixed = [VOLATILITY_START]
  const scaled = [VOLATILITY_START]
  shown.forEach((change, index) => {
    fixed.push(fixed[index] * (1 + change))
    scaled.push(scaled[index] * (1 + weights[index] * change))
  })

  return { weights, fixed, scaled }
}

export const pathStats = (path: number[]): PathStats => ({
  growth: path[path.length - 1] / path[0] - 1,
  drawdown: maxDrawdown(path).depth,
  volatility:
    deviation(path.slice(1).map((value, index) => value / path[index] - 1)) *
    Math.sqrt(SESSIONS_PER_YEAR),
})

/** Fall from the highest value so far, session by session. */
export const drawdownPath = (path: number[]) => {
  const falls: number[] = []
  let high = path[0]
  for (const value of path) {
    high = Math.max(high, value)
    falls.push(value / high - 1)
  }
  return falls
}

const volatilityReading = (
  target: number,
  window: number,
  fixed: PathStats,
  scaled: PathStats,
  weights: number[],
) => {
  const outcome =
    scaled.growth < fixed.growth
      ? 'menos riesgo, a cambio de menos ganancia.'
      : 'menos riesgo, y en este ejemplo sin perder ganancia.'

  return `Con una meta de ${percent(target, 0)} anual y una ventana de ${formatNumber(window)} sesiones, la caída máxima fue ${percent(scaled.drawdown)}, contra ${percent(fixed.drawdown)} con toda la cuenta invertida, y la volatilidad anual, ${percent(scaled.volatility)} contra ${percent(fixed.volatility)}. El resultado fue ${signed(scaled.growth)} contra ${signed(fixed.growth)}: ${outcome} En promedio quedó invertido ${percent(mean(weights), 0)} de la cuenta, y en lo peor de la turbulencia, ${percent(Math.min(...weights), 0)}.`
}

/** Both accounts, their falls and the headline figures, for the lab. */
export const volatilityView = (
  target: number,
  window: number,
): VolatilityView => {
  const run = runVolatility(target, window)
  const fixed = pathStats(run.fixed)
  const scaled = pathStats(run.scaled)
  const fixedFall = drawdownPath(run.fixed)
  const scaledFall = drawdownPath(run.scaled)
  const last = run.fixed.length - 1

  return {
    equity: run.fixed.map((value, session) => ({
      sesion: session,
      fijo: value,
      escalado: run.scaled[session],
    })),
    drawdown: fixedFall.map((value, session) => ({
      sesion: session,
      fijo: value,
      escalado: scaledFall[session],
    })),
    stats: [
      {
        id: 'caida',
        label: 'Caída máxima',
        value: percent(scaled.drawdown),
        hint: `Tamaño fijo: ${percent(fixed.drawdown)}`,
      },
      {
        id: 'volatilidad',
        label: 'Volatilidad anual',
        value: percent(scaled.volatility),
        hint: `Tamaño fijo: ${percent(fixed.volatility)}`,
      },
      {
        id: 'resultado',
        label: 'Resultado del periodo',
        value: signed(scaled.growth),
        hint: `Tamaño fijo: ${signed(fixed.growth)}`,
        tone: scaled.growth >= 0 ? 'good' : 'bad',
      },
      {
        id: 'invertido',
        label: 'Parte invertida, en promedio',
        value: percent(mean(run.weights), 0),
        hint: `Mínimo: ${percent(Math.min(...run.weights), 0)}`,
      },
    ],
    reading: volatilityReading(target, window, fixed, scaled, run.weights),
    equityLabel: `Gráfico de líneas con el valor de una cuenta de ${formatDollars(VOLATILITY_START)} durante ${formatNumber(last)} sesiones de ejemplo. Con toda la cuenta invertida terminó en ${formatDollars(run.fixed[last])}; con el tamaño por volatilidad, en ${formatDollars(run.scaled[last])}.`,
    drawdownLabel: `Gráfico de líneas con la caída desde el máximo anterior, sesión por sesión. La peor fue ${percent(fixed.drawdown)} con toda la cuenta invertida y ${percent(scaled.drawdown)} con el tamaño por volatilidad.`,
  }
}

/** Describes the example series from its phases, so caption and data agree. */
export const volatilityCaption = () => {
  const [calm, fall, rebound] = VOLATILITY_PHASES
  const sessions = VOLATILITY_PHASES.reduce(
    (total, phase) => total + phase.sessions,
    0,
  )

  return `Datos de ejemplo: ${formatNumber(sessions)} sesiones de rendimientos generados al azar con una semilla fija. Primero, unas ${formatNumber(calm.sessions)} sesiones tranquilas, con volatilidad de ${percent(calm.vol, 0)} anual; después, una caída de ${formatNumber(fall.sessions)} sesiones con volatilidad de ${percent(fall.vol, 0)}, un rebote de ${formatNumber(rebound.sessions)} sesiones con ${percent(rebound.vol, 0)} y otra vez calma. No es la historia de ningún mercado.`
}

/** The same target with the shortest and the longest window, for the prose. */
export const volatilityFacts = () => {
  const target = fieldOf<VolatilityFieldId>(VOLATILITY_FIELDS, 'target')
  const window = fieldOf<VolatilityFieldId>(VOLATILITY_FIELDS, 'window')
  const short = runVolatility(target.initial, window.initial)
  const long = pathStats(runVolatility(target.initial, window.max).scaled)

  return {
    target: percent(target.initial, 0),
    window: formatNumber(window.initial),
    longWindow: formatNumber(window.max),
    fixedDrawdown: percent(pathStats(short.fixed).drawdown),
    shortDrawdown: percent(pathStats(short.scaled).drawdown),
    longDrawdown: percent(long.drawdown),
  }
}

/* ── the long record ── */

const CENTURY_METRICS: {
  id: keyof MixStats
  label: string
  format: (value: number) => string
}[] = [
  {
    id: 'growth',
    label: 'Rendimiento anual',
    format: (value) => percent(value),
  },
  {
    id: 'volatility',
    label: 'Volatilidad anual',
    format: (value) => percent(value),
  },
  { id: 'drawdown', label: 'Caída máxima', format: (value) => percent(value) },
  {
    id: 'sharpe',
    label: 'Razón de Sharpe',
    format: (value) => formatNumber(value, 2),
  },
]

/** A 60/40 portfolio with and without a fifth in trend, 1880–2013. */
export const centuryRows = (): CompareRow[] =>
  CENTURY_METRICS.map((metric) => ({
    id: metric.id,
    label: metric.label,
    cells: {
      clasica: metric.format(CENTURY_MIX.classic[metric.id]),
      mezcla: metric.format(CENTURY_MIX.withTrend[metric.id]),
    },
  }))

export const liveRecordData = () => periodData(LIVE_RECORD)

export const liveRecordLabel = () =>
  `Gráfico de barras con el resultado anual de dos índices de fondos de futuros administrados: ${periodList(LIVE_RECORD).join('; ')}. 2008 es el Barclay CTA Index; los demás años, el SG Trend Index, y 2026 llega al ${formatDate(SG_TREND_2026_DATE)}.`

/** A year of the live record as the prose quotes it, "cerca de" included. */
const recordText = (id: string) => {
  const period = LIVE_RECORD.find((item) => item.id === id)
  return period
    ? `${about(period)}${percent(period.value, period.digits ?? 2)}`
    : ''
}

/** Live-record figures the prose quotes, taken from the same constants as the chart. */
export const liveFacts = () => ({
  year2008: recordText('2008'),
  year2022: recordText('2022'),
  year2024: recordText('2024'),
  year2025: recordText('2025'),
  year2026: recordText('2026'),
  date2026: formatDate(SG_TREND_2026_DATE),
  november2026: percent(-SG_TREND_NOVEMBER_2026, 2),
  firstHalf2025: percent(-SG_TREND_H1_2025, 2),
  firstHalf2025Date: formatDate(SG_TREND_H1_2025_DATE),
  /** The same fall with twice the exposure, ignoring costs and compounding. */
  doubledFirstHalf2025: percent(-SG_TREND_H1_2025 * 2, 0),
})

/* ── crashes ── */

export const crashData = () => periodData(CRASH_MONTHS)

export const crashLabel = () =>
  `Gráfico de barras con los ${formatNumber(CRASH_MONTHS.length)} peores meses de la cartera que compra las acciones ganadoras y vende en corto las perdedoras, de 1927 a 2013, en orden de fecha: ${periodList(CRASH_MONTHS).join('; ')}.`

export const mtumData = () => periodData(MTUM_YEARS)

export const mtumLabel = () =>
  `Gráfico de barras con el rendimiento anual de MTUM según su valor liquidativo: ${periodList(MTUM_YEARS).join('; ')}. 2026 llega al ${formatDate(MTUM_YTD_DATE)}.`

export const mtumValue = (id: string) =>
  MTUM_YEARS.find((year) => year.id === id)?.value ?? 0

/** MTUM figures the prose quotes, from the same constants as the chart. */
export const mtumFacts = () => ({
  year2022: percent(-mtumValue('2022'), 2),
  year2024: percent(mtumValue('2024'), 2),
  year2025: percent(mtumValue('2025'), 2),
  year2026: percent(mtumValue('2026'), 2),
  date2026: formatDate(MTUM_YTD_DATE),
})

/* ── funds and Costa Rica ── */

export const fundColumns = (): CompareColumn[] =>
  FUNDS.map((fund) => ({ id: fund.id, label: fund.ticker }))

const fundCells = (pick: (fund: Fund) => string) =>
  Object.fromEntries(FUNDS.map((fund) => [fund.id, pick(fund)]))

const feeText = (fund: Fund) =>
  fund.grossFee !== undefined && fund.waiverUntil
    ? `${percent(fund.fee, 2)} con una exención prometida al menos hasta el ${formatDate(fund.waiverUntil)}; sin ella, ${percent(fund.grossFee, 2)}`
    : percent(fund.fee, 2)

const assetsText = (fund: Fund) =>
  `${formatDollars(fund.assets / 1_000_000)} millones al ${formatDate(fund.assetsDate)}`

const yearText = (fund: Fund) => {
  if (fund.ytd !== null && fund.ytdDate)
    return `${signed(fund.ytd, 2)} al ${formatDate(fund.ytdDate)}${fund.ytdNote ? ', con una fecha de corte algo ambigua' : ''}`
  if (fund.lastMonth !== undefined)
    return `No se obtuvo. En el último mes al ${formatDate(fund.assetsDate)}: ${signed(fund.lastMonth, 2)}`
  return 'No se obtuvo'
}

/** One row per criterion, one column per fund. */
export const fundRows = (): CompareRow[] => [
  { id: 'tiene', label: 'Qué tiene', cells: fundCells((fund) => fund.holds) },
  { id: 'gasto', label: 'Gasto anual', cells: fundCells(feeText) },
  { id: 'activos', label: 'Activos netos', cells: fundCells(assetsText) },
  {
    id: 'inicio',
    label: 'Cotiza desde',
    cells: fundCells((fund) =>
      fund.since ? formatDate(fund.since) : 'No se obtuvo',
    ),
  },
  { id: 'resultado', label: 'Resultado de 2026', cells: fundCells(yearText) },
]

const fundOf = (id: FundId) => FUNDS.find((fund) => fund.id === id) ?? FUNDS[0]

/** Fund figures the prose quotes, from the same constants as the table. */
export const fundFacts = () => {
  const managed = FUNDS.filter((fund) => fund.id !== 'mtum')
  const fees = managed.map((fund) => fund.fee)
  const kmlm = fundOf('kmlm')
  const cta = fundOf('cta')

  return {
    lowFee: percent(Math.min(...fees), 2),
    highFee: percent(Math.max(...fees), 2),
    mtumFee: percent(fundOf('mtum').fee, 2),
    kmlmYear: signed(kmlm.ytd ?? 0, 2),
    ctaYear: signed(cta.ytd ?? 0, 2),
    yearDate: formatDate(kmlm.ytdDate ?? kmlm.assetsDate),
    dispersion: formatNumber(MAN_DISPERSION_POINTS),
  }
}

const colones = (value: number) =>
  `₡${formatNumber(value, Number.isInteger(value) ? 0 : 2)}`

/** Exchange, estate-tax and behaviour figures for the Costa Rican callouts. */
export const costaRicaFacts = () => ({
  buy: colones(BANK_RATES.buy),
  sell: colones(BANK_RATES.sell),
  rateDate: formatDate(BANK_RATES.date),
  roundTrip: percent(1 - BANK_RATES.buy / BANK_RATES.sell),
  threshold: formatDollars(ESTATE_THRESHOLD),
  distribution: formatDollars(KMLM_DISTRIBUTION.amount, 2),
  distributionDate: formatDate(KMLM_DISTRIBUTION.exDate),
  calmGap: formatNumber(BEHAVIOUR_GAP.calm * 100, 1),
  wildGap: formatNumber(BEHAVIOUR_GAP.wild * 100),
})
