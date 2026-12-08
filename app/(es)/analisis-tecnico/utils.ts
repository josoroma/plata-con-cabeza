import {
  AVERAGE_KIND_NAMES,
  BREADTHS,
  BREAKOUT_LOOKBACK,
  BREAKOUT_SEEDS,
  DIVERGENCE_PERIOD,
  DIVERGENCE_SEEDS,
  LEVEL_RESISTANCE,
  LEVEL_SEED,
  LEVEL_SUPPORT,
  LEVEL_SWING_SPAN,
  LEVEL_TOLERANCE,
  MARKET_RECIPES,
  MARKETS,
  OVERFIT_BARS,
  OVERFIT_BATCH,
  OVERFIT_COST,
  OVERFIT_MAX_RUNS,
  OVERFIT_SEED,
  OVERFIT_SPLIT,
  OVERFIT_START,
  OVERFIT_STEP,
  OVERFIT_WARMUP,
  RSI_HORIZON,
  RSI_OVERBOUGHT,
  RSI_OVERSOLD,
  RSI_PEAK_FLOOR,
  STOCHASTIC_OVERBOUGHT,
  STOCHASTIC_OVERSOLD,
  STOCHASTIC_PERIOD,
  SWING_TOLERANCE,
  TREND_ANATOMY,
  TREND_CHOICES,
  TREND_INDEX,
  TREND_ROUNDS,
  TREND_TONES,
} from '@/app/(es)/analisis-tecnico/constants'
import type {
  AverageKind,
  AverageSettings,
  AverageView,
  BreadthId,
  BreakoutKind,
  CrossoverResult,
  DivergenceKind,
  IndicatorLine,
  LevelRead,
  LevelVerdict,
  LevelView,
  MarketId,
  OpenPosition,
  OverfitRun,
  OverfitTally,
  OverfitView,
  Pair,
  PairScore,
  RoleChange,
  RsiRead,
  RsiView,
  SeriesRecipe,
  Swing,
  SwingDrift,
  Trade,
  TrendOption,
  TrendState,
} from '@/app/(es)/analisis-tecnico/types'
import type { StatItem, StatTone } from '@/lib/controls/types'
import type { CompareRow } from '@/lib/course/types'
import {
  formatNumber,
  formatPercent,
  formatPrice,
  formatSignedPercent,
} from '@/lib/format/utils'
import {
  crossings,
  ema,
  macd,
  rsi,
  sma,
  stochastic,
} from '@/lib/market/indicators'
import { Tape, highest, lowest } from '@/lib/market/tape'
import type {
  Bar,
  Line,
  Marker,
  Scenario,
  Segment,
  Tone,
} from '@/lib/market/types'
import { gaussian, seeded } from '@/lib/sim/random'

/* ── shared helpers ── */

/**
 * Caches a builder by its arguments. Charts are rebuilt whenever their
 * scenario object changes, so the same settings must return the same object.
 */
export const remember = <Args extends (string | number | boolean)[], Value>(
  build: (...args: Args) => Value,
) => {
  const cache = new Map<string, Value>()
  return (...args: Args): Value => {
    const key = args.join('|')
    const hit = cache.get(key)
    if (hit !== undefined) return hit
    const value = build(...args)
    cache.set(key, value)
    return value
  }
}

export const signTone = (value: number): StatTone =>
  value > 0 ? 'good' : value < 0 ? 'bad' : 'default'

const times = (count: number) =>
  count === 1 ? 'una vez' : `${formatNumber(count)} veces`

/** Difference between two returns, in percentage points. */
const pointsBetween = (a: number, b: number) =>
  `${formatNumber(Math.abs(a - b) * 100, 1)} puntos porcentuales`

/** Plays a recipe on a tape: the same bars every time, on server and client. */
export const buildBars = ({ start, seed, legs }: SeriesRecipe): Bar[] => {
  const tape = new Tape(start, seed)
  legs.forEach((leg) => tape.to(leg.to, leg.bars, leg.vol))
  return tape.bars
}

export const closesOf = (bars: Bar[]) => bars.map((bar) => bar.c)

/* ── trend ── */

/** The top or bottom reached by each leg of a recipe. */
export const findSwings = (recipe: SeriesRecipe, bars: Bar[]): Swing[] => {
  const swings: Swing[] = []
  let from = 0
  let previous = recipe.start
  for (const leg of recipe.legs) {
    const to = from + leg.bars - 1
    // The first bar of the next leg can still poke past the turn.
    const reach = Math.min(to + 1, bars.length - 1)
    if (leg.to > previous) {
      const at = highest(bars, from, reach)
      swings.push({ kind: 'high', at, price: bars[at].h })
    } else {
      const at = lowest(bars, from, reach)
      swings.push({ kind: 'low', at, price: bars[at].l })
    }
    from = to + 1
    previous = leg.to
  }
  return swings
}

export const pricesOf = (swings: Swing[], kind: Swing['kind']) =>
  swings.filter((swing) => swing.kind === kind).map((swing) => swing.price)

const drift = (prices: number[]): SwingDrift => {
  const steps = prices.slice(1).map((price, index) => price - prices[index])
  if (steps.length === 0) return 'igual'
  if (steps.every((step) => step > SWING_TOLERANCE)) return 'sube'
  if (steps.every((step) => step < -SWING_TOLERANCE)) return 'baja'
  return 'igual'
}

/** Higher highs with higher lows, lower highs with lower lows, or neither. */
export const classifySwings = (swings: Swing[]): TrendState => {
  const highs = drift(pricesOf(swings, 'high'))
  const lows = drift(pricesOf(swings, 'low'))
  if (highs === 'sube' && lows === 'sube') return 'alcista'
  if (highs === 'baja' && lows === 'baja') return 'bajista'
  return 'lateral'
}

export const joinSwings = (
  swings: Swing[],
  kind: Swing['kind'],
  tone: Tone,
): Segment[] => {
  const points = swings.filter((swing) => swing.kind === kind)
  return points.slice(1).map((point, index): Segment => ({
    from: [points[index].at, points[index].price],
    to: [point.at, point.price],
    tone,
    dashed: true,
  }))
}

const swingMarkers = (swings: Swing[], tone: Tone): Marker[] =>
  swings.map((swing) => ({
    at: swing.at,
    side: swing.kind === 'high' ? 'over' : 'under',
    text: swing.kind === 'high' ? 'Máx' : 'Mín',
    tone,
  }))

const trendData = remember((index: number) => {
  const round = TREND_ROUNDS[index]
  const bars = buildBars(round)
  const swings = findSwings(round, bars)
  const tone = TREND_TONES[round.answer]
  const plain: Scenario = { bars }
  const revealed: Scenario = {
    bars,
    markers: swingMarkers(swings, tone),
    segments: [
      ...joinSwings(swings, 'high', tone),
      ...joinSwings(swings, 'low', tone),
    ],
  }
  return { round, swings, plain, revealed }
})

/** Round `turn` of the drill. The sequence is fixed and repeats. */
const trendAt = (turn: number) => trendData((turn - 1) % TREND_ROUNDS.length)

export const trendAnswer = (turn: number) => trendAt(turn).round.answer

export const trendSwings = (turn: number) => trendAt(turn).swings

/** The round's chart: bare while guessing, with its swings marked afterwards. */
export const trendScene = (turn: number, isRevealed: boolean) =>
  isRevealed ? trendAt(turn).revealed : trendAt(turn).plain

/** "Ronda 3 de 9": where the reader is in the fixed sequence. */
export const trendRoundLabel = (turn: number) =>
  `Ronda ${formatNumber(((turn - 1) % TREND_ROUNDS.length) + 1)} de ${formatNumber(TREND_ROUNDS.length)}`

const listPrices = (prices: number[]) =>
  prices.map((price) => formatPrice(price)).join(' → ')

const swingSummary = (swings: Swing[]) =>
  `Máximos: ${listPrices(pricesOf(swings, 'high'))}. Mínimos: ${listPrices(pricesOf(swings, 'low'))}.`

/** Describes the chart for assistive tech, with the swings once they are shown. */
export const trendChartLabel = (turn: number, isRevealed: boolean) =>
  isRevealed
    ? `Gráfico de velas con los máximos y los mínimos marcados. ${swingSummary(trendAt(turn).swings)}`
    : 'Gráfico de velas sin marcas, para clasificar por sus máximos y sus mínimos.'

export const buildTrendOptions = (
  turn: number,
  picked: TrendState | null,
  onPick: (id: TrendState) => void,
): TrendOption[] =>
  TREND_CHOICES.map((choice) => ({
    id: choice.id,
    label: choice.label,
    state:
      picked === null
        ? 'idle'
        : choice.id === trendAnswer(turn)
          ? 'correct'
          : choice.id === picked
            ? 'wrong'
            : 'idle',
    isDisabled: picked !== null,
    onSelect: () => onPick(choice.id),
  }))

/** Names the answer and points at the highs and lows that decide it. */
export const trendFeedback = (turn: number, picked: TrendState | null) => {
  if (picked === null) return ''
  const { round, swings } = trendAt(turn)
  const choice =
    TREND_CHOICES.find((item) => item.id === round.answer) ?? TREND_CHOICES[0]
  const name = choice.label.toLowerCase()
  const opening =
    picked === round.answer ? `Correcto: ${name}.` : `Era ${name}.`
  return [opening, choice.rule, swingSummary(swings), round.note]
    .filter(Boolean)
    .join(' ')
}

export const trendStats = (
  right: number,
  total: number,
  streak: number,
): StatItem[] => [
  {
    id: 'aciertos',
    label: 'Aciertos',
    value: `${formatNumber(right)} de ${formatNumber(total)}`,
  },
  {
    id: 'racha',
    label: 'Racha',
    value: formatNumber(streak),
    tone: streak >= 3 ? 'good' : 'default',
  },
]

const buildTrendAnatomy = (): Scenario => {
  const bars = buildBars(TREND_ANATOMY)
  const swings = findSwings(TREND_ANATOMY, bars)
  const highs = swings.filter((swing) => swing.kind === 'high')
  const lows = swings.filter((swing) => swing.kind === 'low')
  const [first, , , anchor] = lows
  const slope = (anchor.price - first.price) / (anchor.at - first.at)
  const lineAt = (at: number) => first.price + slope * (at - first.at)
  const broken = bars.findIndex(
    (bar, at) => at > anchor.at && bar.c < lineAt(at),
  )
  const end = bars.length - 1
  const lowerHigh = highs[highs.length - 1]
  const lowerLow = lows[lows.length - 1]
  const rising = swings.filter(
    (swing) => swing !== lowerHigh && swing !== lowerLow && swing.at < broken,
  )

  return {
    bars,
    segments: [
      {
        from: [first.at, first.price],
        to: [end, lineAt(end)],
        tone: 'bull',
        dashed: true,
      },
    ],
    markers: [
      ...rising.map((swing): Marker => ({
        at: swing.at,
        side: swing.kind === 'high' ? 'over' : 'under',
        tone: 'bull',
      })),
      { at: broken, side: 'over', text: 'Rompe la línea', tone: 'neutral' },
      {
        at: lowerHigh.at,
        side: 'over',
        text: 'Máximo más bajo',
        tone: 'bear',
      },
      {
        at: lowerLow.at,
        side: 'under',
        text: 'Mínimo más bajo',
        tone: 'bear',
      },
    ],
  }
}

const TREND_ANATOMY_SCENE = buildTrendAnatomy()

/** An uptrend, its trendline and the three steps that end it. */
export const trendAnatomyScene = () => TREND_ANATOMY_SCENE

/* ── support and resistance ── */

/** A range with a ceiling and a floor, a breakout and a return to the ceiling. */
const buildLevelBars = (): Bar[] => {
  const tape = new Tape(100, LEVEL_SEED)
  tape.to(103, 6).pokeTo(LEVEL_RESISTANCE)
  tape.to(99, 6).dipTo(LEVEL_SUPPORT)
  tape.to(103.2, 7).pokeTo(LEVEL_RESISTANCE + 0.1)
  tape.to(99.2, 6).dipTo(LEVEL_SUPPORT - 0.1)
  tape.to(103.3, 7).pokeTo(LEVEL_RESISTANCE - 0.1)
  tape.to(100.6, 5).to(103.5, 4)
  tape.bar({ gap: 0.1, body: 2.1, up: 0.2, dn: 0.1, vol: 1.8 })
  tape.to(107, 4).to(104.7, 4).dipTo(LEVEL_RESISTANCE)
  tape.to(109, 8)
  return tape.bars
}

const LEVEL_BARS = buildLevelBars()

/** A turn needs neighbours on both sides, so the edges of the chart never count. */
const isSwing = (bars: Bar[], at: number, side: 'h' | 'l') => {
  const from = at - LEVEL_SWING_SPAN
  const to = at + LEVEL_SWING_SPAN
  if (from < 0 || to > bars.length - 1) return false
  return bars
    .slice(from, to + 1)
    .every((bar) => (side === 'h' ? bar.h <= bars[at].h : bar.l >= bars[at].l))
}

/**
 * Counts how the price treated a horizontal line: swing highs that stopped
 * at it, swing lows that stopped at it, and closes that changed sides.
 */
export const readLevel = (
  bars: Bar[],
  price: number,
  tolerance = LEVEL_TOLERANCE,
): LevelRead => {
  const read: LevelRead = { price, resistance: [], support: [], crossings: [] }
  let side = 0
  bars.forEach((bar, at) => {
    if (isSwing(bars, at, 'h') && Math.abs(bar.h - price) <= tolerance)
      read.resistance.push(at)
    if (isSwing(bars, at, 'l') && Math.abs(bar.l - price) <= tolerance)
      read.support.push(at)
    const next = Math.sign(bar.c - price)
    if (next === 0) return
    if (side !== 0 && next !== side)
      read.crossings.push({ at, dir: next > 0 ? 1 : -1 })
    side = next
  })
  return read
}

/**
 * The line stopped the price from one side, a close crossed it once and it
 * then held the price from the other side. Null when that did not happen.
 */
const roleChange = ({
  resistance,
  support,
  crossings,
}: LevelRead): RoleChange | null => {
  if (crossings.length !== 1) return null
  const [{ at, dir }] = crossings
  const before = dir === 1 ? resistance : support
  const after = dir === 1 ? support : resistance
  const isClean =
    before.length > 0 &&
    after.length > 0 &&
    before.every((touch) => touch < at) &&
    after.every((touch) => touch > at)
  return isClean ? { dir, before: before.length, after: after.length } : null
}

/** How often a close crossed the line, without a subject. */
const crossedText = (breaks: number) =>
  breaks === 0
    ? 'nunca la cruzó al cierre'
    : breaks === 1
      ? 'la cruzó una sola vez al cierre'
      : `la cruzó ${formatNumber(breaks)} veces al cierre`

const roleText = ({ dir, before, after }: RoleChange) =>
  dir === 1
    ? `La línea frenó al precio ${times(before)} como resistencia. Después un cierre la cruzó hacia arriba y, cuando el precio regresó, lo sostuvo ${times(after)} como soporte: un cambio de papel.`
    : `La línea sostuvo al precio ${times(before)} como soporte. Después un cierre la cruzó hacia abajo y, cuando el precio regresó, lo frenó ${times(after)} como resistencia: un cambio de papel.`

/** Says what kind of level a line is, from its touches and its breaks. */
export const judgeLevel = (read: LevelRead): LevelVerdict => {
  const touches = read.resistance.length + read.support.length
  const breaks = read.crossings.length
  const role = roleChange(read)

  if (breaks >= 3)
    return {
      name: 'Sin nivel',
      tone: 'bad',
      text: `El precio cruzó esta línea ${formatNumber(breaks)} veces al cierre. Quedó en medio de la zona donde se negoció, y ahí el precio pasa de un lado al otro sin detenerse.`,
    }
  if (touches >= 3 && role !== null)
    return { name: 'Claro', tone: 'good', text: roleText(role) }
  if (touches >= 3)
    return {
      name: 'Claro',
      tone: 'good',
      text:
        breaks === 2
          ? `El precio giró ${times(touches)} en esta zona. La cruzó una vez al cierre y volvió a cerrar del lado de antes.`
          : `El precio giró ${times(touches)} en esta zona y ${crossedText(breaks)}.`,
    }
  if (touches === 2)
    return {
      name: 'En formación',
      tone: 'accent',
      text: `Dos giros en la misma zona marcan un nivel posible, y el precio ${crossedText(breaks)}. Un tercer toque le daría más respaldo. Mueva la línea un poco: los toques rara vez caen en el mismo precio exacto.`,
    }
  if (touches === 1)
    return {
      name: 'Débil',
      tone: 'default',
      text: `Un solo giro cae en esta zona, y el precio ${crossedText(breaks)}. Un toque aislado puede ser casualidad.`,
    }
  if (breaks === 0)
    return {
      name: 'Sin historia',
      tone: 'default',
      text: 'Ningún giro del precio cae en esta zona y ningún cierre la cruzó. Sin toques, la línea no tiene historia que la respalde.',
    }
  return {
    name: 'Débil',
    tone: 'default',
    text: `Ningún giro cae en esta zona, y el precio ${crossedText(breaks)}. Pasó de largo sin detenerse.`,
  }
}

export const levelStats = (
  read: LevelRead,
  verdict: LevelVerdict,
): StatItem[] => [
  {
    id: 'resistencia',
    label: 'Toques como resistencia',
    value: formatNumber(read.resistance.length),
    hint: 'Máximos que giraron en la zona',
  },
  {
    id: 'soporte',
    label: 'Toques como soporte',
    value: formatNumber(read.support.length),
    hint: 'Mínimos que giraron en la zona',
  },
  {
    id: 'cruces',
    label: 'Cruces al cierre',
    value: formatNumber(read.crossings.length),
    hint: 'Cierres que pasaron al otro lado',
    tone: read.crossings.length >= 3 ? 'bad' : 'default',
  },
  { id: 'lectura', label: 'Nivel', value: verdict.name, tone: verdict.tone },
]

const levelMarkers = (read: LevelRead): Marker[] => [
  ...read.resistance.map((at): Marker => ({ at, side: 'over', tone: 'bear' })),
  ...read.support.map((at): Marker => ({ at, side: 'under', tone: 'bull' })),
  // With many crossings the labels would cover the candles; the count says it.
  ...(read.crossings.length <= 2
    ? read.crossings.map(({ at, dir }): Marker => ({
        at,
        side: dir === 1 ? 'under' : 'over',
        text: dir === 1 ? 'Cierra arriba' : 'Cierra abajo',
        tone: 'primary',
      }))
    : []),
]

const levelViewAt = remember((price: number): LevelView => {
  const read = readLevel(LEVEL_BARS, price)
  const verdict = judgeLevel(read)
  return {
    scenario: {
      bars: LEVEL_BARS,
      levels: [{ price, label: 'Su línea', tone: 'primary' }],
      markers: levelMarkers(read),
    },
    stats: levelStats(read, verdict),
    verdict,
    label: `Gráfico de velas con una línea horizontal en ${formatPrice(price)}. ${verdict.text}`,
  }
})

/** Everything the level lab draws for a line at `price`. */
export const levelView = (price: number) => levelViewAt(price)

export const levelBars = () => LEVEL_BARS

/** How the lab decides what counts as a touch, in the reader's terms. */
export const levelCaption = () =>
  `Datos de ejemplo. Una vela cuenta como toque cuando su máximo o su mínimo es el extremo entre las ${formatNumber(LEVEL_SWING_SPAN)} velas de cada lado y queda a menos de ${formatPrice(LEVEL_TOLERANCE)} de la línea. Flechas rojas: toques como resistencia. Flechas verdes: toques como soporte.`

/** Volume of one session against the average of the sessions before it. */
const volumeRatio = (bars: Bar[], at: number) => {
  const before = bars.slice(Math.max(0, at - BREAKOUT_LOOKBACK), at)
  const mean = before.reduce((sum, bar) => sum + bar.v, 0) / before.length
  return bars[at].v / mean
}

const buildBreakout = (kind: BreakoutKind) => {
  const tape = new Tape(100, BREAKOUT_SEEDS[kind])
  tape.to(103.2, 6).pokeTo(LEVEL_RESISTANCE).to(100.4, 6)
  tape
    .to(103.3, 6)
    .pokeTo(LEVEL_RESISTANCE + 0.05)
    .to(101.2, 5)
  tape.to(103.4, 5)

  if (kind === 'confirmada') {
    tape.bar({ gap: 0.1, body: 2.2, up: 0.2, dn: 0.1, vol: 1.7 })
    const breakout = tape.i
    tape.to(107, 3, 1.5).to(104.8, 4, 0.6)
    tape.dipTo(LEVEL_RESISTANCE + 0.05, 0.4, 0.7)
    const retest = tape.i
    tape.to(109.5, 7, 1.2)
    const scenario: Scenario = {
      bars: tape.bars,
      levels: [
        {
          price: LEVEL_RESISTANCE,
          label: 'Resistencia, luego soporte',
          tone: 'primary',
          dashed: true,
        },
      ],
      markers: [
        { at: breakout, side: 'under', text: 'Ruptura', tone: 'bull' },
        { at: retest, side: 'under', text: 'Regresa y rebota', tone: 'bull' },
      ],
      panes: [{ kind: 'volume' }],
    }
    return { scenario, ratio: volumeRatio(tape.bars, breakout) }
  }

  tape.bar({ gap: 0.05, body: 0.9, up: 0.3, dn: 0.1, vol: 0.6 })
  const breakout = tape.i
  tape.bar({ gap: 0, body: 0.2, up: 0.4, dn: 0.25, vol: 0.5 })
  tape.bar({ gap: -0.1, body: -1.4, up: 0.15, dn: 0.2, vol: 1.6 })
  const failure = tape.i
  tape.to(99.6, 7, 1.2)
  const scenario: Scenario = {
    bars: tape.bars,
    levels: [
      {
        price: LEVEL_RESISTANCE,
        label: 'Resistencia',
        tone: 'primary',
        dashed: true,
      },
    ],
    markers: [
      { at: breakout, side: 'over', text: 'Ruptura', tone: 'neutral' },
      { at: failure, side: 'over', text: 'Cierra debajo', tone: 'bear' },
    ],
    panes: [{ kind: 'volume' }],
  }
  return { scenario, ratio: volumeRatio(tape.bars, breakout) }
}

const BREAKOUTS = {
  confirmada: buildBreakout('confirmada'),
  fallida: buildBreakout('fallida'),
}

/** The same breakout with and without volume behind it. */
export const breakoutScene = (kind: BreakoutKind) => BREAKOUTS[kind].scenario

/** Volume of the breakout session against the average of the ones before. */
export const breakoutVolumeRatio = (kind: BreakoutKind) => BREAKOUTS[kind].ratio

export const breakoutCaption = (kind: BreakoutKind) => {
  const ratio = `${formatNumber(BREAKOUTS[kind].ratio, 1)} veces`
  const lookback = formatNumber(BREAKOUT_LOOKBACK)
  return kind === 'confirmada'
    ? `Datos de ejemplo. La vela de la ruptura negoció ${ratio} el volumen promedio de las ${lookback} sesiones anteriores. Días después, el precio regresó a la vieja resistencia con poco volumen y rebotó desde ahí.`
    : `Datos de ejemplo. La vela de la ruptura negoció apenas ${ratio} el volumen promedio de las ${lookback} sesiones anteriores. Dos velas después, un cierre debajo de la línea, con mucho volumen, dejó la ruptura sin validez.`
}

/* ── moving averages ── */

const marketData = remember((id: MarketId) => {
  const bars = buildBars(MARKET_RECIPES[id])
  return { bars, closes: closesOf(bars) }
})

export const marketCloses = (id: MarketId) => marketData(id).closes

const findMarket = (id: MarketId) =>
  MARKETS.find((market) => market.value === id) ?? MARKETS[0]

export const movingAverage = (
  closes: number[],
  period: number,
  kind: AverageKind,
): IndicatorLine => (kind === 'ema' ? ema(closes, period) : sma(closes, period))

/**
 * Follows a long-only crossover rule with all the capital: buy at the close
 * when `fast` crosses above `slow`, sell at the close when it crosses back.
 * Every purchase and every sale gives up `cost` of the amount traded.
 */
export const runCrossover = (
  closes: number[],
  fast: IndicatorLine,
  slow: IndicatorLine,
  cost: number,
): CrossoverResult => {
  const signals = crossings(fast, slow)
  const byBar = new Map(signals.map((signal) => [signal.at, signal.dir]))
  const trades: Trade[] = []
  const equity: number[] = []
  let cash = 1
  let units = 0
  let open: OpenPosition | null = null

  for (let at = 0; at < closes.length; at++) {
    const close = closes[at]
    const dir = byBar.get(at)
    if (dir === 1 && open === null) {
      open = { at, price: close, stake: cash }
      units = (cash * (1 - cost)) / close
      cash = 0
    } else if (dir === -1 && open !== null) {
      cash = units * close * (1 - cost)
      trades.push({
        entryAt: open.at,
        entry: open.price,
        exitAt: at,
        exit: close,
        gain: cash / open.stake - 1,
      })
      units = 0
      open = null
    }
    equity.push(open === null ? cash : units * close)
  }

  const closed = trades.length
  const last = closes.length - 1
  // A position still open at the end is valued at the last close.
  if (open !== null)
    trades.push({
      entryAt: open.at,
      entry: open.price,
      exitAt: null,
      exit: closes[last],
      gain: equity[last] / open.stake - 1,
    })

  return {
    signals,
    trades,
    equity,
    whipsaws: trades.filter((trade) => trade.exitAt !== null && trade.gain < 0)
      .length,
    closed,
    result: equity.length > 0 ? equity[last] - 1 : 0,
  }
}

/** Buys at the first close, pays `cost` once and holds to the last close. */
export const buyAndHold = (closes: number[], cost: number) =>
  (closes[closes.length - 1] * (1 - cost)) / closes[0] - 1

const averageLabel = (kind: AverageKind, period: number) =>
  `${AVERAGE_KIND_NAMES[kind]} de ${formatNumber(period)} sesiones`

export const crossingMarkers = (
  signals: CrossoverResult['signals'],
): Marker[] =>
  signals.map(({ at, dir }) => ({
    at,
    side: dir === 1 ? 'under' : 'over',
    tone: dir === 1 ? 'bull' : 'bear',
  }))

const averageScene = remember(
  (
    market: MarketId,
    kind: AverageKind,
    fast: number,
    slow: number,
  ): Scenario => {
    const { bars, closes } = marketData(market)
    const fastLine = movingAverage(closes, fast, kind)
    const slowLine = movingAverage(closes, slow, kind)
    return {
      bars,
      lines: [
        {
          label: averageLabel(kind, fast),
          tone: 'primary',
          values: fastLine,
          width: 2,
        },
        {
          label: averageLabel(kind, slow),
          tone: 'alt',
          values: slowLine,
          width: 2,
        },
      ],
      markers: crossingMarkers(crossings(fastLine, slowLine)),
    }
  },
)

export const averageStats = (
  outcome: CrossoverResult,
  hold: number,
): StatItem[] => {
  const ups = outcome.signals.filter((signal) => signal.dir === 1).length
  return [
    {
      id: 'cruces',
      label: 'Cruces',
      value: formatNumber(outcome.signals.length),
      hint: `${formatNumber(ups)} hacia arriba y ${formatNumber(outcome.signals.length - ups)} hacia abajo`,
    },
    {
      id: 'falsas',
      label: 'Señales falsas',
      value: `${formatNumber(outcome.whipsaws)} de ${formatNumber(outcome.closed)}`,
      hint: 'Ventas con pérdida',
      tone:
        outcome.closed > 0 && outcome.whipsaws * 2 > outcome.closed
          ? 'bad'
          : 'default',
    },
    {
      id: 'regla',
      label: 'Resultado de la regla',
      value: formatSignedPercent(outcome.result),
      hint: 'Después de costos',
      tone: signTone(outcome.result),
    },
    {
      id: 'mantener',
      label: 'Comprar y mantener',
      value: formatSignedPercent(hold),
      hint: 'Misma serie, mismo costo',
      tone: signTone(hold),
    },
  ]
}

/** What happened to the purchases the rule closed. */
const salesText = ({ closed, whipsaws }: CrossoverResult) => {
  if (closed === 0) return 'Todavía estaba comprada al final de la serie.'
  if (whipsaws === 0)
    return closed === 1
      ? 'La única venta que hizo fue con ganancia.'
      : `Las ${formatNumber(closed)} ventas que hizo fueron con ganancia.`
  if (whipsaws === closed)
    return closed === 1
      ? 'La única venta que hizo fue con pérdida.'
      : `Las ${formatNumber(closed)} ventas que hizo fueron con pérdida.`
  return `De ${formatNumber(closed)} ventas, ${formatNumber(whipsaws)} ${whipsaws === 1 ? 'fue' : 'fueron'} con pérdida.`
}

export const averageReading = (
  { market, fast, slow }: AverageSettings,
  outcome: CrossoverResult,
  hold: number,
) => {
  const buys = outcome.trades.length
  if (buys === 0)
    return `Con medias de ${formatNumber(fast)} y ${formatNumber(slow)} sesiones no hubo ningún cruce hacia arriba y la regla nunca compró. ${findMarket(market).averageNote}`
  const side = outcome.result >= hold ? 'por encima' : 'por debajo'
  return `La regla compró ${times(buys)}. ${salesText(outcome)} Terminó ${pointsBetween(outcome.result, hold)} ${side} de comprar y mantener. ${findMarket(market).averageNote}`
}

/** Chart, headline numbers and reading for one setting of the average lab. */
export const averageView = (settings: AverageSettings): AverageView => {
  const { market, kind, fast, slow, cost } = settings
  const closes = marketCloses(market)
  const outcome = runCrossover(
    closes,
    movingAverage(closes, fast, kind),
    movingAverage(closes, slow, kind),
    cost,
  )
  const hold = buyAndHold(closes, cost)
  return {
    scenario: averageScene(market, kind, fast, slow),
    stats: averageStats(outcome, hold),
    reading: averageReading(settings, outcome, hold),
    label: `Gráfico de velas de la serie ${findMarket(market).label.toLowerCase()} con una ${averageLabel(kind, fast)} y una ${averageLabel(kind, slow)}. Las flechas marcan ${formatNumber(outcome.signals.length)} cruces.`,
  }
}

/* ── oscillators ── */

export const flatLine = (length: number, value: number) =>
  Array.from({ length }, () => value)

const rsiPane = (line: IndicatorLine, period: number) => ({
  kind: 'lines' as const,
  title: 'RSI',
  lines: [
    {
      label: `RSI de ${formatNumber(period)} sesiones`,
      tone: 'primary',
      values: line,
      width: 2,
    },
    {
      label: `Sobrecompra (${RSI_OVERBOUGHT})`,
      tone: 'bear',
      values: flatLine(line.length, RSI_OVERBOUGHT),
      dashed: true,
    },
    {
      label: `Sobreventa (${RSI_OVERSOLD})`,
      tone: 'bull',
      values: flatLine(line.length, RSI_OVERSOLD),
      dashed: true,
    },
  ] satisfies Line[],
})

/**
 * Counts overbought and oversold sessions, and checks where the close was
 * `horizon` sessions after each move into overbought.
 */
export const readRsi = (
  closes: number[],
  line: IndicatorLine,
  horizon = RSI_HORIZON,
): RsiRead => {
  const read: RsiRead = {
    measured: 0,
    overbought: 0,
    oversold: 0,
    entries: [],
    dips: [],
    peakAfterFirst: null,
  }
  line.forEach((value, at) => {
    if (value === null) return
    read.measured += 1
    if (value > RSI_OVERBOUGHT) read.overbought += 1
    if (value < RSI_OVERSOLD) read.oversold += 1
    const before = at > 0 ? line[at - 1] : null
    if (before === null) return
    if (before <= RSI_OVERBOUGHT && value > RSI_OVERBOUGHT)
      read.entries.push({
        at,
        isHigherLater:
          at + horizon < closes.length
            ? closes[at + horizon] > closes[at]
            : null,
      })
    if (before >= RSI_OVERSOLD && value < RSI_OVERSOLD) read.dips.push(at)
  })
  const [first] = read.entries
  if (first)
    read.peakAfterFirst =
      Math.max(...closes.slice(first.at)) / closes[first.at] - 1
  return read
}

const rsiScene = remember((market: MarketId, period: number): Scenario => {
  const { bars, closes } = marketData(market)
  const line = rsi(closes, period)
  const read = readRsi(closes, line)
  return {
    bars,
    markers: [
      ...read.entries.map(({ at }): Marker => ({
        at,
        side: 'over',
        tone: 'bear',
      })),
      ...read.dips.map((at): Marker => ({ at, side: 'under', tone: 'bull' })),
    ],
    panes: [rsiPane(line, period)],
  }
})

export const rsiStats = (read: RsiRead): StatItem[] => {
  const judged = read.entries.filter((entry) => entry.isHigherLater !== null)
  const higher = judged.filter((entry) => entry.isHigherLater).length
  return [
    {
      id: 'sobrecompra',
      label: `Sesiones sobre ${RSI_OVERBOUGHT}`,
      value: formatNumber(read.overbought),
      hint: `De ${formatNumber(read.measured)} con lectura`,
    },
    {
      id: 'sobreventa',
      label: `Sesiones bajo ${RSI_OVERSOLD}`,
      value: formatNumber(read.oversold),
      hint: `De ${formatNumber(read.measured)} con lectura`,
    },
    {
      id: 'entradas',
      label: 'Entradas en sobrecompra',
      value: formatNumber(read.entries.length),
      hint: `Cruces del ${RSI_OVERBOUGHT} hacia arriba`,
    },
    {
      id: 'despues',
      label: 'Precio más alto después',
      value: `${formatNumber(higher)} de ${formatNumber(judged.length)}`,
      hint: `${formatNumber(RSI_HORIZON)} sesiones más tarde`,
    },
  ]
}

export const rsiReading = (market: MarketId, period: number, read: RsiRead) => {
  if (read.entries.length === 0)
    return `Con un periodo de ${formatNumber(period)} sesiones, el RSI no pasó de ${RSI_OVERBOUGHT} ni una vez en esta serie. Un periodo largo promedia tantas sesiones que la línea casi no sale de la franja central; uno corto la manda a los extremos a cada rato.`
  const judged = read.entries.filter((entry) => entry.isHigherLater !== null)
  const higher = judged.filter((entry) => entry.isHigherLater).length
  const horizon = formatNumber(RSI_HORIZON)
  const later =
    judged.length === 0
      ? ''
      : judged.length === 1
        ? ` ${horizon} sesiones después, el precio estaba ${higher === 1 ? 'más alto' : 'igual o más bajo'}.`
        : ` En ${formatNumber(higher)} de las ${formatNumber(judged.length)} veces que se pueden evaluar, el precio estaba más alto ${horizon} sesiones después.`
  const peak =
    read.peakAfterFirst === null
      ? ''
      : read.peakAfterFirst < RSI_PEAK_FLOOR
        ? ' Después de la primera, el precio no volvió a cerrar más arriba.'
        : ` Después de la primera, el precio todavía subió otro ${formatPercent(read.peakAfterFirst)}.`
  return `El RSI entró ${times(read.entries.length)} en sobrecompra.${later}${peak} ${findMarket(market).rsiNote}`
}

/** Chart, headline numbers and reading for one setting of the RSI lab. */
export const rsiView = (market: MarketId, period: number): RsiView => {
  const closes = marketCloses(market)
  const read = readRsi(closes, rsi(closes, period))
  return {
    scenario: rsiScene(market, period),
    stats: rsiStats(read),
    reading: rsiReading(market, period, read),
    label: `Gráfico de velas de la serie ${findMarket(market).label.toLowerCase()} con el RSI de ${formatNumber(period)} sesiones en un panel inferior y líneas en ${RSI_OVERBOUGHT} y ${RSI_OVERSOLD}.`,
  }
}

const rsiMarker = (line: IndicatorLine, at: number, tone: Tone): Marker => ({
  at,
  side: 'over',
  text: `RSI ${formatNumber(line[at] ?? 0)}`,
  tone,
})

const buildDivergence = (kind: DivergenceKind) => {
  const tape = new Tape(100, DIVERGENCE_SEEDS[kind])
  const peaks: number[] = []
  // The oscillator needs a stretch of ordinary sessions before it has a value.
  tape.chop(16, 0.5, 1)
  if (kind === 'giro') {
    tape.to(110.5, 8)
    peaks.push(tape.i)
    tape.to(106.5, 6).to(108.8, 4).to(107.8, 2).to(110.4, 4).to(109.5, 2)
    tape.to(111.6, 4)
    peaks.push(tape.i)
    tape.to(103, 10)
  } else {
    tape.to(109.5, 8)
    peaks.push(tape.i)
    tape.to(106.8, 5).to(108.6, 4).to(107.8, 2).to(110.9, 5)
    peaks.push(tape.i)
    tape.to(108.8, 4).to(110.6, 4).to(109.9, 2).to(112.6, 5)
    peaks.push(tape.i)
    tape.to(110.8, 4).to(118.5, 10)
  }
  const bars = tape.bars
  const line = rsi(closesOf(bars), DIVERGENCE_PERIOD)
  const tops = peaks.map((at) => highest(bars, at - 1, at + 1))
  const scenario: Scenario = {
    bars,
    markers: tops.map((at, index) =>
      rsiMarker(line, at, index === 0 ? 'neutral' : 'bear'),
    ),
    segments: tops.slice(1).map((at, index): Segment => ({
      from: [tops[index], bars[tops[index]].h],
      to: [at, bars[at].h],
      tone: 'bear',
      dashed: true,
    })),
    panes: [rsiPane(line, DIVERGENCE_PERIOD)],
  }
  return {
    scenario,
    highs: tops.map((at) => bars[at].h),
    readings: tops.map((at) => line[at] ?? 0),
  }
}

const DIVERGENCES = {
  giro: buildDivergence('giro'),
  continua: buildDivergence('continua'),
}

/** A higher high in price with a lower high in the RSI, and what came next. */
export const divergenceScene = (kind: DivergenceKind) =>
  DIVERGENCES[kind].scenario

/** Price highs and RSI readings at each marked top, for tests and captions. */
export const divergencePeaks = (kind: DivergenceKind) => ({
  highs: DIVERGENCES[kind].highs,
  readings: DIVERGENCES[kind].readings,
})

export const divergenceCaption = (kind: DivergenceKind) => {
  const readings = DIVERGENCES[kind].readings.map((value) =>
    formatNumber(value),
  )
  return kind === 'giro'
    ? `Datos de ejemplo. El segundo máximo del precio supera al primero, pero el RSI baja de ${readings[0]} a ${readings[1]}: el último tramo subió con menos fuerza. Después el precio cae.`
    : `Datos de ejemplo. El precio marca tres máximos cada vez más altos mientras el RSI baja de ${readings[0]} a ${readings[1]} y luego a ${readings[2]}. Son dos divergencias seguidas, y la subida continúa.`
}

/* ── three oscillators, one story ── */

const buildRedundancy = () => {
  const { bars, closes } = marketData('lateral')
  const strength = rsi(closes, DIVERGENCE_PERIOD)
  const { k } = stochastic(bars, STOCHASTIC_PERIOD)
  const { line, signal, hist } = macd(closes)
  const sides = closes.flatMap((_, at) => {
    const [a, b, c] = [strength[at], k[at], line[at]]
    if (a == null || b == null || c == null) return []
    return [{ rsi: a > 50, stochastic: b > 50, macd: c > 0 }]
  })
  const pairAgrees = sides.filter((side) => side.rsi === side.stochastic)
  const allAgree = pairAgrees.filter((side) => side.rsi === side.macd)
  const scenario: Scenario = {
    bars,
    panes: [
      {
        kind: 'lines',
        title: 'RSI',
        lines: [
          { label: 'RSI (14)', tone: 'primary', values: strength, width: 2 },
        ],
        levels: [{ price: RSI_OVERBOUGHT }, { price: RSI_OVERSOLD }],
      },
      {
        kind: 'lines',
        title: 'Estocástico',
        lines: [
          { label: 'Estocástico %K (14, 3)', tone: 'alt', values: k, width: 2 },
        ],
        levels: [
          { price: STOCHASTIC_OVERBOUGHT },
          { price: STOCHASTIC_OVERSOLD },
        ],
      },
      {
        kind: 'lines',
        title: 'MACD',
        lines: [
          { label: 'MACD (12, 26)', tone: 'bull', values: line, width: 2 },
          {
            label: 'Línea de señal (9)',
            tone: 'neutral',
            values: signal,
            dashed: true,
          },
        ],
        histogram: hist,
        levels: [{ price: 0 }],
      },
    ],
  }
  return {
    scenario,
    pairShare: pairAgrees.length / sides.length,
    allShare: allAgree.length / sides.length,
  }
}

const REDUNDANCY = buildRedundancy()

export const redundancyScene = () => REDUNDANCY.scenario

/** How often the three oscillators sat on the same side of their midline. */
export const redundancyShares = () => ({
  pair: REDUNDANCY.pairShare,
  all: REDUNDANCY.allShare,
})

export const redundancyCaption = () =>
  `Datos de ejemplo: la serie lateral de los laboratorios. El RSI y el estocástico estuvieron del mismo lado de su línea media en el ${formatPercent(REDUNDANCY.pairShare, 0)} de las sesiones, y los tres indicadores coincidieron en el ${formatPercent(REDUNDANCY.allShare, 0)}. Los tres salen de los mismos cierres, así que su acuerdo no suma tres confirmaciones.`

/* ── overfitting ── */

/**
 * A driftless random walk: each session's move ignores the ones before, so
 * no rule has a real edge on it and any backtest profit is luck.
 */
export const randomWalk = (seed: number, length: number): Bar[] => {
  const random = seeded(seed)
  const tape = new Tape(OVERFIT_START, seed)
  for (let at = 0; at < length; at++)
    tape.bar({
      gap: 0,
      body: tape.c * OVERFIT_STEP * gaussian(random),
      up: tape.c * OVERFIT_STEP * random() * 0.5,
      dn: tape.c * OVERFIT_STEP * random() * 0.5,
    })
  return tape.bars
}

const findBreadth = (id: BreadthId) =>
  BREADTHS.find((breadth) => breadth.value === id) ?? BREADTHS[0]

/** Every fast/slow combination a search of this breadth tries. */
export const listPairs = (id: BreadthId): Pair[] => {
  const { kinds, fasts, slows } = findBreadth(id)
  return kinds.flatMap((kind) =>
    fasts.flatMap((fast) =>
      slows.filter((slow) => slow > fast).map((slow) => ({ kind, fast, slow })),
    ),
  )
}

/** Gain of an equity curve between two sessions. */
export const gainBetween = (equity: number[], from: number, to: number) =>
  equity[to] / equity[from] - 1

/**
 * Runs every pair and scores each half separately. The first `warmup` closes
 * only feed the averages, so a rule can act from the first scored session.
 */
export const scorePairs = (
  closes: number[],
  pairs: Pair[],
  warmup: number,
  split: number,
  cost: number,
): PairScore[] => {
  const scored = closes.slice(warmup)
  const lineOf = remember((kind: AverageKind, period: number) =>
    movingAverage(closes, period, kind).slice(warmup),
  )
  return pairs.map((pair) => {
    const { equity } = runCrossover(
      scored,
      lineOf(pair.kind, pair.fast),
      lineOf(pair.kind, pair.slow),
      cost,
    )
    return {
      ...pair,
      train: gainBetween(equity, 0, split),
      test: gainBetween(equity, split, scored.length - 1),
    }
  })
}

/** The pair that did best on the first half. Ties keep the earlier one. */
export const pickBest = (scores: PairScore[]) =>
  scores.reduce((best, score) => (score.train > best.train ? score : best))

/** Rebuilt on demand: only the scores are kept for every series visited. */
export const overfitData = (run: number) => {
  const all = randomWalk(OVERFIT_SEED + run, OVERFIT_WARMUP + OVERFIT_BARS)
  return {
    allCloses: closesOf(all),
    bars: all.slice(OVERFIT_WARMUP),
    closes: closesOf(all).slice(OVERFIT_WARMUP),
  }
}

const overfitRunAt = remember((run: number, breadth: BreadthId): OverfitRun => {
  const { allCloses, closes } = overfitData(run)
  const scores = scorePairs(
    allCloses,
    listPairs(breadth),
    OVERFIT_WARMUP,
    OVERFIT_SPLIT,
    OVERFIT_COST,
  )
  return {
    run,
    tested: scores.length,
    best: pickBest(scores),
    holdTrain: (closes[OVERFIT_SPLIT] * (1 - OVERFIT_COST)) / closes[0] - 1,
    holdTest: closes[closes.length - 1] / closes[OVERFIT_SPLIT] - 1,
    winners: scores.filter((score) => score.train > 0).length,
  }
})

/** Searches the first half of series `run` and tests the winner on the second. */
export const overfitRun = (run: number, breadth: BreadthId) =>
  overfitRunAt(run, breadth)

/** Averages the search over every series seen so far. */
export const tallyRuns = (runs: OverfitRun[]): OverfitTally => ({
  runs: runs.length,
  meanTrain: runs.reduce((sum, item) => sum + item.best.train, 0) / runs.length,
  meanTest: runs.reduce((sum, item) => sum + item.best.test, 0) / runs.length,
  repeated: runs.filter((item) => item.best.test > 0).length,
  beatHold: runs.filter((item) => item.best.test > item.holdTest).length,
})

const pairLabel = ({ kind, fast, slow }: Pair) =>
  `${AVERAGE_KIND_NAMES[kind]} ${formatNumber(fast)}/${formatNumber(slow)}`

const overfitScene = remember((run: number, breadth: BreadthId): Scenario => {
  const { allCloses, bars, closes } = overfitData(run)
  const { best } = overfitRunAt(run, breadth)
  const { equity } = runCrossover(
    closes,
    movingAverage(allCloses, best.fast, best.kind).slice(OVERFIT_WARMUP),
    movingAverage(allCloses, best.slow, best.kind).slice(OVERFIT_WARMUP),
    OVERFIT_COST,
  )
  // Drawn on the price scale: both start at the first close.
  const curve = equity.map((value) => value * closes[0])
  return {
    bars,
    // An empty focus dims every candle, so the two result curves stand out.
    focus: [],
    lines: [
      {
        label: 'Regla elegida, primera mitad',
        tone: 'primary',
        values: curve.map((value, at) => (at <= OVERFIT_SPLIT ? value : null)),
        width: 2,
      },
      {
        label: 'La misma regla, segunda mitad',
        tone: 'alt',
        values: curve.map((value, at) => (at >= OVERFIT_SPLIT ? value : null)),
        width: 2,
      },
    ],
    markers: [
      {
        at: OVERFIT_SPLIT,
        side: 'over',
        text: 'Hasta aquí se buscó',
        tone: 'neutral',
      },
    ],
  }
})

export const overfitStats = (item: OverfitRun): StatItem[] => [
  {
    id: 'mejor',
    label: 'Mejor combinación',
    value: pairLabel(item.best),
    hint: `Entre ${formatNumber(item.tested)} probadas`,
  },
  {
    id: 'primera',
    label: 'Primera mitad',
    value: formatSignedPercent(item.best.train),
    hint: 'Donde se eligió',
    tone: signTone(item.best.train),
  },
  {
    id: 'segunda',
    label: 'Segunda mitad',
    value: formatSignedPercent(item.best.test),
    hint: 'Datos que no vio',
    tone: signTone(item.best.test),
  },
  {
    id: 'mantener',
    label: 'Comprar y mantener',
    value: formatSignedPercent(item.holdTest),
    hint: 'Segunda mitad',
    tone: signTone(item.holdTest),
  },
]

const winnersText = (winners: number) =>
  winners === 0
    ? 'ninguna ganó plata'
    : winners === 1
      ? 'una ganó plata'
      : `${formatNumber(winners)} ganaron plata`

/** States the gap between the half that was searched and the half that was not. */
export const overfitReading = (item: OverfitRun) => {
  const { best, tested, winners, holdTrain } = item
  const top = best.train > 0 ? 'La mejor' : 'La menos mala'
  const found = `De ${formatNumber(tested)} combinaciones, ${winnersText(winners)} en la primera mitad, donde comprar y mantener dejó ${formatSignedPercent(holdTrain)}. ${top} (${pairLabel(best)}) dejó ${formatSignedPercent(best.train)}.`
  if (best.test >= best.train)
    return `${found} En la segunda mitad dejó ${formatSignedPercent(best.test)}. Esta vez salió mejor que en la búsqueda, y también es azar: la serie no tiene ninguna ventaja escondida.`
  return `${found} En la segunda mitad, con sesiones que no participaron en la búsqueda, dejó ${formatSignedPercent(best.test)}: ${pointsBetween(best.train, best.test)} menos.`
}

export const overfitTallyText = (tally: OverfitTally) =>
  tally.runs === 1
    ? 'Una sola serie no alcanza para separar suerte de ventaja. Pruebe con otras y vea el promedio.'
    : `En las ${formatNumber(tally.runs)} series vistas, la combinación elegida promedió ${formatSignedPercent(tally.meanTrain)} en la primera mitad y ${formatSignedPercent(tally.meanTest)} en la segunda. En la segunda mitad ganó plata en ${formatNumber(tally.repeated)} series y le ganó a comprar y mantener en ${formatNumber(tally.beatHold)}.`

/** "Serie 3": which example series the demo is showing. */
export const overfitRunLabel = (run: number) => `Serie ${formatNumber(run)}`

export const overfitBatchLabel = () =>
  `${formatNumber(OVERFIT_BATCH)} series más`

/** The series after `step` more, never past the last one the demo offers. */
export const nextRun = (run: number, step: number) =>
  Math.min(run + step, OVERFIT_MAX_RUNS)

export const canAdvanceRun = (run: number) => run < OVERFIT_MAX_RUNS

/** Everything the demo draws after `run` series searched at this breadth. */
export const overfitView = (run: number, breadth: BreadthId): OverfitView => {
  const current = overfitRunAt(run, breadth)
  const seen = Array.from({ length: run }, (_, index) =>
    overfitRunAt(index + 1, breadth),
  )
  return {
    scenario: overfitScene(run, breadth),
    stats: overfitStats(current),
    reading: overfitReading(current),
    tally: overfitTallyText(tallyRuns(seen)),
    label: `Gráfico de velas atenuadas de la serie de ejemplo ${formatNumber(run)}, con la curva de resultados de la regla ${pairLabel(current.best)} en dos colores: la mitad donde se eligió y la mitad siguiente.`,
  }
}

export const overfitCaption = () =>
  `Datos de ejemplo. Cada serie es un paseo aleatorio: lo que el precio hace en una sesión no depende de las anteriores, así que ninguna regla tiene ventaja real sobre ella. Las velas son también el resultado de comprar y mantener. Costo supuesto: ${formatPercent(OVERFIT_COST, 2)} por operación.`

/* ── evidence ── */

/** The trend-following index by period, formatted for the comparison table. */
export const trendIndexRows = (): CompareRow[] =>
  TREND_INDEX.map((period) => ({
    id: period.id,
    label: period.label,
    cells: {
      resultado: `${period.isApproximate ? 'Cerca de ' : ''}${formatSignedPercent(period.value, period.digits)}`,
      detalle: period.note,
    },
  }))
