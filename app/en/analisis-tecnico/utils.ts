import {
  AVERAGE_KIND_NAMES,
  BREAKOUT_LOOKBACK,
  BREAKOUT_SEEDS,
  DIVERGENCE_PERIOD,
  DIVERGENCE_SEEDS,
  LEVEL_RESISTANCE,
  LEVEL_SWING_SPAN,
  LEVEL_TOLERANCE,
  MARKET_RECIPES,
  OVERFIT_BATCH,
  OVERFIT_COST,
  OVERFIT_SPLIT,
  OVERFIT_WARMUP,
  RSI_HORIZON,
  RSI_OVERBOUGHT,
  RSI_OVERSOLD,
  RSI_PEAK_FLOOR,
  STOCHASTIC_OVERBOUGHT,
  STOCHASTIC_OVERSOLD,
  STOCHASTIC_PERIOD,
  TREND_ANATOMY,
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
  OverfitRun,
  OverfitTally,
  OverfitView,
  Pair,
  RoleChange,
  RsiRead,
  RsiView,
  Swing,
  TrendOption,
  TrendState,
} from '@/app/(es)/analisis-tecnico/types'
import {
  breakoutVolumeRatio,
  buildBars,
  buyAndHold,
  closesOf,
  crossingMarkers,
  divergencePeaks,
  findSwings,
  flatLine,
  joinSwings,
  levelBars,
  movingAverage,
  overfitData,
  overfitRun,
  pricesOf,
  readLevel,
  readRsi,
  redundancyShares,
  remember,
  runCrossover,
  signTone,
  tallyRuns,
} from '@/app/(es)/analisis-tecnico/utils'
import {
  MARKETS,
  TREND_CHOICES,
  TREND_INDEX,
  TREND_ROUNDS,
} from '@/app/en/analisis-tecnico/constants'
import type { StatItem } from '@/lib/controls/types'
import type { CompareRow } from '@/lib/course/types'
import {
  formatNumber,
  formatPercent,
  formatPrice,
  formatSignedPercent,
} from '@/lib/format-en/utils'
import { crossings, macd, rsi, stochastic } from '@/lib/market/indicators'
import { Tape, highest } from '@/lib/market/tape'
import type { Line, Marker, Scenario, Segment, Tone } from '@/lib/market/types'

// The English text of the lesson. Price series, indicator maths, level counts
// and backtests come from the Spanish route's utils, so both editions draw
// the same charts and reach the same numbers.

/* ── shared helpers ── */

const times = (count: number) =>
  count === 1 ? 'once' : count === 2 ? 'twice' : `${formatNumber(count)} times`

/** Difference between two returns, in percentage points. */
const pointsBetween = (a: number, b: number) =>
  `${formatNumber(Math.abs(a - b) * 100, 1)} percentage points`

const swingMarkers = (swings: Swing[], tone: Tone): Marker[] =>
  swings.map((swing) => ({
    at: swing.at,
    side: swing.kind === 'high' ? 'over' : 'under',
    text: swing.kind === 'high' ? 'High' : 'Low',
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

/** The round's chart: bare while guessing, with its swings marked afterwards. */
export const trendScene = (turn: number, isRevealed: boolean) =>
  isRevealed ? trendAt(turn).revealed : trendAt(turn).plain

/** "Round 3 of 9": where the reader is in the fixed sequence. */
export const trendRoundLabel = (turn: number) =>
  `Round ${formatNumber(((turn - 1) % TREND_ROUNDS.length) + 1)} of ${formatNumber(TREND_ROUNDS.length)}`

const listPrices = (prices: number[]) =>
  prices.map((price) => formatPrice(price)).join(' → ')

const swingSummary = (swings: Swing[]) =>
  `Highs: ${listPrices(pricesOf(swings, 'high'))}. Lows: ${listPrices(pricesOf(swings, 'low'))}.`

/** Describes the chart for assistive tech, with the swings once they are shown. */
export const trendChartLabel = (turn: number, isRevealed: boolean) =>
  isRevealed
    ? `Candlestick chart with the highs and the lows marked. ${swingSummary(trendAt(turn).swings)}`
    : 'Candlestick chart with no marks, to classify by its highs and its lows.'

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
        : choice.id === trendAt(turn).round.answer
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
    picked === round.answer ? `Correct: ${name}.` : `It was ${name}.`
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
    label: 'Correct',
    value: `${formatNumber(right)} of ${formatNumber(total)}`,
  },
  {
    id: 'racha',
    label: 'Streak',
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
      { at: broken, side: 'over', text: 'Breaks the line', tone: 'neutral' },
      {
        at: lowerHigh.at,
        side: 'over',
        text: 'Lower high',
        tone: 'bear',
      },
      {
        at: lowerLow.at,
        side: 'under',
        text: 'Lower low',
        tone: 'bear',
      },
    ],
  }
}

const TREND_ANATOMY_SCENE = buildTrendAnatomy()

/** An uptrend, its trendline and the three steps that end it. */
export const trendAnatomyScene = () => TREND_ANATOMY_SCENE

/* ── support and resistance ── */

/**
 * The line stopped the price from one side, a close crossed it once and it
 * then held the price from the other side. Null when that did not happen.
 */
const roleChange = ({
  resistance,
  support,
  crossings: crosses,
}: LevelRead): RoleChange | null => {
  if (crosses.length !== 1) return null
  const [{ at, dir }] = crosses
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
    ? 'never crossed it on a close'
    : breaks === 1
      ? 'crossed it only once on a close'
      : `crossed it ${formatNumber(breaks)} times on a close`

const roleText = ({ dir, before, after }: RoleChange) =>
  dir === 1
    ? `The line stopped the price ${times(before)} as resistance. Then a close crossed it upwards and, when the price came back, the line held it up ${times(after)} as support: a role reversal.`
    : `The line held the price up ${times(before)} as support. Then a close crossed it downwards and, when the price came back, the line stopped it ${times(after)} as resistance: a role reversal.`

/** Says what kind of level a line is, from its touches and its breaks. */
export const judgeLevel = (read: LevelRead): LevelVerdict => {
  const touches = read.resistance.length + read.support.length
  const breaks = read.crossings.length
  const role = roleChange(read)

  if (breaks >= 3)
    return {
      name: 'No level',
      tone: 'bad',
      text: `The price crossed this line ${formatNumber(breaks)} times on a close. It sits in the middle of the zone where the trading happened, and there the price passes from one side to the other without stopping.`,
    }
  if (touches >= 3 && role !== null)
    return { name: 'Clear', tone: 'good', text: roleText(role) }
  if (touches >= 3)
    return {
      name: 'Clear',
      tone: 'good',
      text:
        breaks === 2
          ? `The price turned ${times(touches)} in this zone. It crossed it once on a close and then closed back on the side it came from.`
          : `The price turned ${times(touches)} in this zone and ${crossedText(breaks)}.`,
    }
  if (touches === 2)
    return {
      name: 'Forming',
      tone: 'accent',
      text: `Two turns in the same zone mark a possible level, and the price ${crossedText(breaks)}. A third touch would give it more backing. Move the line a little: touches rarely land on exactly the same price.`,
    }
  if (touches === 1)
    return {
      name: 'Weak',
      tone: 'default',
      text: `Only one turn falls in this zone, and the price ${crossedText(breaks)}. A single touch may be chance.`,
    }
  if (breaks === 0)
    return {
      name: 'No history',
      tone: 'default',
      text: 'No turn of the price falls in this zone and no close crossed it. With no touches, the line has no history to back it.',
    }
  return {
    name: 'Weak',
    tone: 'default',
    text: `No turn falls in this zone, and the price ${crossedText(breaks)}. It went straight through without stopping.`,
  }
}

export const levelStats = (
  read: LevelRead,
  verdict: LevelVerdict,
): StatItem[] => [
  {
    id: 'resistencia',
    label: 'Touches as resistance',
    value: formatNumber(read.resistance.length),
    hint: 'Highs that turned in the zone',
  },
  {
    id: 'soporte',
    label: 'Touches as support',
    value: formatNumber(read.support.length),
    hint: 'Lows that turned in the zone',
  },
  {
    id: 'cruces',
    label: 'Crosses on a close',
    value: formatNumber(read.crossings.length),
    hint: 'Closes that ended on the other side',
    tone: read.crossings.length >= 3 ? 'bad' : 'default',
  },
  { id: 'lectura', label: 'Level', value: verdict.name, tone: verdict.tone },
]

const levelMarkers = (read: LevelRead): Marker[] => [
  ...read.resistance.map((at): Marker => ({ at, side: 'over', tone: 'bear' })),
  ...read.support.map((at): Marker => ({ at, side: 'under', tone: 'bull' })),
  // With many crossings the labels would cover the candles; the count says it.
  ...(read.crossings.length <= 2
    ? read.crossings.map(({ at, dir }): Marker => ({
        at,
        side: dir === 1 ? 'under' : 'over',
        text: dir === 1 ? 'Closes above' : 'Closes below',
        tone: 'primary',
      }))
    : []),
]

const levelViewAt = remember((price: number): LevelView => {
  const bars = levelBars()
  const read = readLevel(bars, price)
  const verdict = judgeLevel(read)
  return {
    scenario: {
      bars,
      levels: [{ price, label: 'Your line', tone: 'primary' }],
      markers: levelMarkers(read),
    },
    stats: levelStats(read, verdict),
    verdict,
    label: `Candlestick chart with a horizontal line at ${formatPrice(price)}. ${verdict.text}`,
  }
})

/** Everything the level lab draws for a line at `price`. */
export const levelView = (price: number) => levelViewAt(price)

/** How the lab decides what counts as a touch, in the reader's terms. */
export const levelCaption = () =>
  `Example data. A candle counts as a touch when its high or its low is the extreme among the ${formatNumber(LEVEL_SWING_SPAN)} candles on each side and lies less than ${formatPrice(LEVEL_TOLERANCE)} from the line. Red arrows: touches as resistance. Green arrows: touches as support.`

const buildBreakout = (kind: BreakoutKind): Scenario => {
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
    return {
      bars: tape.bars,
      levels: [
        {
          price: LEVEL_RESISTANCE,
          label: 'Resistance, then support',
          tone: 'primary',
          dashed: true,
        },
      ],
      markers: [
        { at: breakout, side: 'under', text: 'Breakout', tone: 'bull' },
        {
          at: retest,
          side: 'under',
          text: 'Comes back and bounces',
          tone: 'bull',
        },
      ],
      panes: [{ kind: 'volume' }],
    }
  }

  tape.bar({ gap: 0.05, body: 0.9, up: 0.3, dn: 0.1, vol: 0.6 })
  const breakout = tape.i
  tape.bar({ gap: 0, body: 0.2, up: 0.4, dn: 0.25, vol: 0.5 })
  tape.bar({ gap: -0.1, body: -1.4, up: 0.15, dn: 0.2, vol: 1.6 })
  const failure = tape.i
  tape.to(99.6, 7, 1.2)
  return {
    bars: tape.bars,
    levels: [
      {
        price: LEVEL_RESISTANCE,
        label: 'Resistance',
        tone: 'primary',
        dashed: true,
      },
    ],
    markers: [
      { at: breakout, side: 'over', text: 'Breakout', tone: 'neutral' },
      { at: failure, side: 'over', text: 'Closes below', tone: 'bear' },
    ],
    panes: [{ kind: 'volume' }],
  }
}

const BREAKOUTS = {
  confirmada: buildBreakout('confirmada'),
  fallida: buildBreakout('fallida'),
}

/** The same breakout with and without volume behind it. */
export const breakoutScene = (kind: BreakoutKind) => BREAKOUTS[kind]

export const breakoutCaption = (kind: BreakoutKind) => {
  const ratio = `${formatNumber(breakoutVolumeRatio(kind), 1)} times`
  const lookback = formatNumber(BREAKOUT_LOOKBACK)
  return kind === 'confirmada'
    ? `Example data. The breakout candle traded ${ratio} the average volume of the previous ${lookback} sessions. Days later, the price came back to the old resistance on low volume and bounced from there.`
    : `Example data. The breakout candle traded only ${ratio} the average volume of the previous ${lookback} sessions. Two candles later, a close below the line, on heavy volume, invalidated the breakout.`
}

/* ── moving averages ── */

const marketData = remember((id: MarketId) => {
  const bars = buildBars(MARKET_RECIPES[id])
  return { bars, closes: closesOf(bars) }
})

const findMarket = (id: MarketId) =>
  MARKETS.find((market) => market.value === id) ?? MARKETS[0]

/** "10-session SMA": the name of one average in the legend and the labels. */
const averageLabel = (kind: AverageKind, period: number) =>
  `${formatNumber(period)}-session ${AVERAGE_KIND_NAMES[kind]}`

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
      label: 'Crossovers',
      value: formatNumber(outcome.signals.length),
      hint: `${formatNumber(ups)} up and ${formatNumber(outcome.signals.length - ups)} down`,
    },
    {
      id: 'falsas',
      label: 'False signals',
      value: `${formatNumber(outcome.whipsaws)} of ${formatNumber(outcome.closed)}`,
      hint: 'Sales at a loss',
      tone:
        outcome.closed > 0 && outcome.whipsaws * 2 > outcome.closed
          ? 'bad'
          : 'default',
    },
    {
      id: 'regla',
      label: 'Rule result',
      value: formatSignedPercent(outcome.result),
      hint: 'After costs',
      tone: signTone(outcome.result),
    },
    {
      id: 'mantener',
      label: 'Buy and hold',
      value: formatSignedPercent(hold),
      hint: 'Same series, same cost',
      tone: signTone(hold),
    },
  ]
}

/** What happened to the purchases the rule closed. */
const salesText = ({ closed, whipsaws }: CrossoverResult) => {
  if (closed === 0)
    return 'It was still holding a position at the end of the series.'
  if (whipsaws === 0)
    return closed === 1
      ? 'The only sale it made was at a profit.'
      : `All ${formatNumber(closed)} sales it made were at a profit.`
  if (whipsaws === closed)
    return closed === 1
      ? 'The only sale it made was at a loss.'
      : `All ${formatNumber(closed)} sales it made were at a loss.`
  return `Of ${formatNumber(closed)} sales, ${formatNumber(whipsaws)} ${whipsaws === 1 ? 'was' : 'were'} at a loss.`
}

export const averageReading = (
  { market, fast, slow }: AverageSettings,
  outcome: CrossoverResult,
  hold: number,
) => {
  const buys = outcome.trades.length
  if (buys === 0)
    return `With averages of ${formatNumber(fast)} and ${formatNumber(slow)} sessions there was no upward crossover and the rule never bought. ${findMarket(market).averageNote}`
  const side = outcome.result >= hold ? 'above' : 'below'
  return `The rule bought ${times(buys)}. ${salesText(outcome)} It ended ${pointsBetween(outcome.result, hold)} ${side} buy and hold. ${findMarket(market).averageNote}`
}

/** Chart, headline numbers and reading for one setting of the average lab. */
export const averageView = (settings: AverageSettings): AverageView => {
  const { market, kind, fast, slow, cost } = settings
  const { closes } = marketData(market)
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
    label: `Candlestick chart of the ${findMarket(market).label.toLowerCase()} series with two averages, the ${averageLabel(kind, fast)} and the ${averageLabel(kind, slow)}. The arrows mark ${formatNumber(outcome.signals.length)} crossovers.`,
  }
}

/* ── oscillators ── */

const rsiPane = (line: IndicatorLine, period: number) => ({
  kind: 'lines' as const,
  title: 'RSI',
  lines: [
    {
      label: `${formatNumber(period)}-session RSI`,
      tone: 'primary',
      values: line,
      width: 2,
    },
    {
      label: `Overbought (${RSI_OVERBOUGHT})`,
      tone: 'bear',
      values: flatLine(line.length, RSI_OVERBOUGHT),
      dashed: true,
    },
    {
      label: `Oversold (${RSI_OVERSOLD})`,
      tone: 'bull',
      values: flatLine(line.length, RSI_OVERSOLD),
      dashed: true,
    },
  ] satisfies Line[],
})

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
      label: `Sessions above ${RSI_OVERBOUGHT}`,
      value: formatNumber(read.overbought),
      hint: `Of ${formatNumber(read.measured)} with a reading`,
    },
    {
      id: 'sobreventa',
      label: `Sessions below ${RSI_OVERSOLD}`,
      value: formatNumber(read.oversold),
      hint: `Of ${formatNumber(read.measured)} with a reading`,
    },
    {
      id: 'entradas',
      label: 'Entries into overbought',
      value: formatNumber(read.entries.length),
      hint: `Crosses above ${RSI_OVERBOUGHT}`,
    },
    {
      id: 'despues',
      label: 'Higher price afterwards',
      value: `${formatNumber(higher)} of ${formatNumber(judged.length)}`,
      hint: `${formatNumber(RSI_HORIZON)} sessions later`,
    },
  ]
}

export const rsiReading = (market: MarketId, period: number, read: RsiRead) => {
  if (read.entries.length === 0)
    return `With a period of ${formatNumber(period)} sessions, the RSI did not go above ${RSI_OVERBOUGHT} even once in this series. A long period averages so many sessions that the line barely leaves the central band; a short one keeps sending it to the extremes.`
  const judged = read.entries.filter((entry) => entry.isHigherLater !== null)
  const higher = judged.filter((entry) => entry.isHigherLater).length
  const horizon = formatNumber(RSI_HORIZON)
  const later =
    judged.length === 0
      ? ''
      : judged.length === 1
        ? ` ${horizon} sessions later, the price was ${higher === 1 ? 'higher' : 'the same or lower'}.`
        : ` In ${formatNumber(higher)} of the ${formatNumber(judged.length)} times that can be checked, the price was higher ${horizon} sessions later.`
  const peak =
    read.peakAfterFirst === null
      ? ''
      : read.peakAfterFirst < RSI_PEAK_FLOOR
        ? ' After the first one, the price did not close any higher.'
        : ` After the first one, the price still rose another ${formatPercent(read.peakAfterFirst)}.`
  return `The RSI entered overbought ${times(read.entries.length)}.${later}${peak} ${findMarket(market).rsiNote}`
}

/** Chart, headline numbers and reading for one setting of the RSI lab. */
export const rsiView = (market: MarketId, period: number): RsiView => {
  const { closes } = marketData(market)
  const read = readRsi(closes, rsi(closes, period))
  return {
    scenario: rsiScene(market, period),
    stats: rsiStats(read),
    reading: rsiReading(market, period, read),
    label: `Candlestick chart of the ${findMarket(market).label.toLowerCase()} series with the ${formatNumber(period)}-session RSI in a lower panel and lines at ${RSI_OVERBOUGHT} and ${RSI_OVERSOLD}.`,
  }
}

const rsiMarker = (line: IndicatorLine, at: number, tone: Tone): Marker => ({
  at,
  side: 'over',
  text: `RSI ${formatNumber(line[at] ?? 0)}`,
  tone,
})

const buildDivergence = (kind: DivergenceKind): Scenario => {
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
  return {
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
}

const DIVERGENCES = {
  giro: buildDivergence('giro'),
  continua: buildDivergence('continua'),
}

/** A higher high in price with a lower high in the RSI, and what came next. */
export const divergenceScene = (kind: DivergenceKind) => DIVERGENCES[kind]

export const divergenceCaption = (kind: DivergenceKind) => {
  const readings = divergencePeaks(kind).readings.map((value) =>
    formatNumber(value),
  )
  return kind === 'giro'
    ? `Example data. The second price high is above the first, but the RSI falls from ${readings[0]} to ${readings[1]}: the last leg rose with less strength. Then the price falls.`
    : `Example data. The price makes three higher and higher highs while the RSI falls from ${readings[0]} to ${readings[1]} and then to ${readings[2]}. That is two divergences in a row, and the rise continues.`
}

/* ── three oscillators, one story ── */

const buildRedundancy = (): Scenario => {
  const { bars, closes } = marketData('lateral')
  const strength = rsi(closes, DIVERGENCE_PERIOD)
  const { k } = stochastic(bars, STOCHASTIC_PERIOD)
  const { line, signal, hist } = macd(closes)
  return {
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
        title: 'Stochastic',
        lines: [
          { label: 'Stochastic %K (14, 3)', tone: 'alt', values: k, width: 2 },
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
            label: 'Signal line (9)',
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
}

const REDUNDANCY_SCENE = buildRedundancy()

export const redundancyScene = () => REDUNDANCY_SCENE

export const redundancyCaption = () => {
  const { pair, all } = redundancyShares()
  return `Example data: the sideways series from the labs. The RSI and the stochastic were on the same side of their midline in ${formatPercent(pair, 0)} of the sessions, and all three indicators agreed in ${formatPercent(all, 0)}. All three come from the same closes, so their agreement does not add up to three confirmations.`
}

/* ── overfitting ── */

const pairLabel = ({ kind, fast, slow }: Pair) =>
  `${AVERAGE_KIND_NAMES[kind]} ${formatNumber(fast)}/${formatNumber(slow)}`

const overfitScene = remember((run: number, breadth: BreadthId): Scenario => {
  const { allCloses, bars, closes } = overfitData(run)
  const { best } = overfitRun(run, breadth)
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
        label: 'Chosen rule, first half',
        tone: 'primary',
        values: curve.map((value, at) => (at <= OVERFIT_SPLIT ? value : null)),
        width: 2,
      },
      {
        label: 'The same rule, second half',
        tone: 'alt',
        values: curve.map((value, at) => (at >= OVERFIT_SPLIT ? value : null)),
        width: 2,
      },
    ],
    markers: [
      {
        at: OVERFIT_SPLIT,
        side: 'over',
        text: 'Searched up to here',
        tone: 'neutral',
      },
    ],
  }
})

export const overfitStats = (item: OverfitRun): StatItem[] => [
  {
    id: 'mejor',
    label: 'Best combination',
    value: pairLabel(item.best),
    hint: `Out of ${formatNumber(item.tested)} tested`,
  },
  {
    id: 'primera',
    label: 'First half',
    value: formatSignedPercent(item.best.train),
    hint: 'Where it was chosen',
    tone: signTone(item.best.train),
  },
  {
    id: 'segunda',
    label: 'Second half',
    value: formatSignedPercent(item.best.test),
    hint: 'Data it did not see',
    tone: signTone(item.best.test),
  },
  {
    id: 'mantener',
    label: 'Buy and hold',
    value: formatSignedPercent(item.holdTest),
    hint: 'Second half',
    tone: signTone(item.holdTest),
  },
]

const winnersText = (winners: number) =>
  winners === 0
    ? 'none made money'
    : winners === 1
      ? 'one made money'
      : `${formatNumber(winners)} made money`

/** States the gap between the half that was searched and the half that was not. */
export const overfitReading = (item: OverfitRun) => {
  const { best, tested, winners, holdTrain } = item
  const top = best.train > 0 ? 'The best one' : 'The least bad one'
  const found = `Of ${formatNumber(tested)} combinations, ${winnersText(winners)} in the first half, where buy and hold returned ${formatSignedPercent(holdTrain)}. ${top} (${pairLabel(best)}) returned ${formatSignedPercent(best.train)}.`
  if (best.test >= best.train)
    return `${found} In the second half it returned ${formatSignedPercent(best.test)}. This time it did better than in the search, and that is chance too: the series has no hidden edge.`
  return `${found} In the second half, with sessions that played no part in the search, it returned ${formatSignedPercent(best.test)}: ${pointsBetween(best.train, best.test)} less.`
}

export const overfitTallyText = (tally: OverfitTally) =>
  tally.runs === 1
    ? 'A single series is not enough to tell luck from an edge. Try others and watch the average.'
    : `Across the ${formatNumber(tally.runs)} series seen, the chosen combination averaged ${formatSignedPercent(tally.meanTrain)} in the first half and ${formatSignedPercent(tally.meanTest)} in the second. In the second half it made money in ${formatNumber(tally.repeated)} series and beat buy and hold in ${formatNumber(tally.beatHold)}.`

/** "Series 3": which example series the demo is showing. */
export const overfitRunLabel = (run: number) => `Series ${formatNumber(run)}`

export const overfitBatchLabel = () =>
  `${formatNumber(OVERFIT_BATCH)} more series`

/** Everything the demo draws after `run` series searched at this breadth. */
export const overfitView = (run: number, breadth: BreadthId): OverfitView => {
  const current = overfitRun(run, breadth)
  const seen = Array.from({ length: run }, (_, index) =>
    overfitRun(index + 1, breadth),
  )
  return {
    scenario: overfitScene(run, breadth),
    stats: overfitStats(current),
    reading: overfitReading(current),
    tally: overfitTallyText(tallyRuns(seen)),
    label: `Candlestick chart, dimmed, of example series ${formatNumber(run)}, with the result curve of the ${pairLabel(current.best)} rule in two colours: the half where it was chosen and the half after it.`,
  }
}

export const overfitCaption = () =>
  `Example data. Each series is a random walk: what the price does in one session does not depend on the previous ones, so no rule has a real edge on it. The candles are also the result of buying and holding. Assumed cost: ${formatPercent(OVERFIT_COST, 2)} per trade.`

/* ── evidence ── */

/** The trend-following index by period, formatted for the comparison table. */
export const trendIndexRows = (): CompareRow[] =>
  TREND_INDEX.map((period) => ({
    id: period.id,
    label: period.label,
    cells: {
      resultado: `${period.isApproximate ? 'About ' : ''}${formatSignedPercent(period.value, period.digits)}`,
      detalle: period.note,
    },
  }))
