import {
  FILTER_SIZES,
  GLYPH_BODY_WIDTH,
  GLYPH_WIDTH,
} from '@/app/(es)/velas/constants'
import type {
  CandleGeometry,
  CandleReading,
  CandleShape,
  ContextKind,
  DrillOption,
  DrillRound,
  PatternChip,
  PatternFilter,
  PatternId,
  TimeframeId,
} from '@/app/(es)/velas/types'
import {
  findPattern as findSpanishPattern,
  priceToY,
  timeframeScene,
  toCandle,
} from '@/app/(es)/velas/utils'
import { PATTERNS, TIMEFRAMES } from '@/app/en/velas/constants'
import type { StatItem } from '@/lib/controls/types'
import {
  formatNumber,
  formatPercent,
  formatPrice,
  formatSignedPercent,
} from '@/lib/format-en/utils'
import { Tape } from '@/lib/market/tape'
import type { Scenario } from '@/lib/market/types'

// The English text of the lesson. Price series, rounds and geometry maths
// come from the Spanish route's utils, so both editions draw the same charts.

/* ── the candle builder ── */

/** Names the candle the sliders describe and says what it shows. */
export const readCandle = (shape: CandleShape): CandleReading => {
  const body = Math.abs(shape.close - shape.open)
  const range = body + shape.upper + shape.lower
  const isUp = shape.close >= shape.open

  if (range === 0)
    return {
      name: 'No movement',
      tone: 'default',
      text: 'All four prices match: nobody moved the price during the whole period.',
    }

  const share = body / range

  if (share < 0.08) {
    if (shape.lower > shape.upper * 2)
      return {
        name: 'Dragonfly doji',
        tone: 'accent',
        text: 'It opened and closed near the high after visiting much lower prices. Sellers lost all the ground they had gained.',
      }
    if (shape.upper > shape.lower * 2)
      return {
        name: 'Gravestone doji',
        tone: 'accent',
        text: 'It opened and closed near the low after rising. Buyers held on to none of the advance.',
      }
    return {
      name: 'Doji',
      tone: 'accent',
      text: 'Open and close almost equal: buyers and sellers ended up tied.',
    }
  }

  if (share <= 0.35) {
    if (shape.lower >= body * 2 && shape.upper <= body * 0.6)
      return {
        name: 'Hammer shape',
        tone: 'accent',
        text: 'Body at the top and a long lower wick. After a fall it is a hammer; after a rise, a hanging man.',
      }
    if (shape.upper >= body * 2 && shape.lower <= body * 0.6)
      return {
        name: 'Shooting star shape',
        tone: 'accent',
        text: 'Body at the bottom and a long upper wick. After a rise it is a shooting star; after a fall, an inverted hammer.',
      }
    return {
      name: 'Spinning top',
      tone: 'default',
      text: 'A small body with wicks on both sides: the price moved quite a bit and ended near where it started.',
    }
  }

  if (shape.upper + shape.lower <= range * 0.06)
    return isUp
      ? {
          name: 'Bullish marubozu',
          tone: 'good',
          text: 'No wicks: it opened at the low and closed at the high. Buyers were in charge the whole period.',
        }
      : {
          name: 'Bearish marubozu',
          tone: 'bad',
          text: 'No wicks: it opened at the high and closed at the low. Sellers were in charge the whole period.',
        }

  return isUp
    ? {
        name: 'Bullish candle',
        tone: 'good',
        text: `The close ended above the open, and the body takes up ${formatPercent(share, 0)} of the range. The larger that share, the clearer the buyers' edge was.`,
      }
    : {
        name: 'Bearish candle',
        tone: 'bad',
        text: `The close ended below the open, and the body takes up ${formatPercent(share, 0)} of the range. The larger that share, the clearer the sellers' edge was.`,
      }
}

export const candleStats = (shape: CandleShape): StatItem[] => {
  const { open, close, high, low } = toCandle(shape)
  const range = high - low
  const change = (close - open) / open

  return [
    { id: 'maximo', label: 'High', value: formatPrice(high) },
    { id: 'minimo', label: 'Low', value: formatPrice(low) },
    {
      id: 'cuerpo',
      label: 'Body',
      value: formatPercent(range ? Math.abs(close - open) / range : 0, 0),
      hint: 'Of the whole range',
    },
    {
      id: 'variacion',
      label: 'Change',
      value: formatSignedPercent(change, 2),
      tone: change > 0 ? 'good' : change < 0 ? 'bad' : 'default',
      hint: 'From open to close',
    },
  ]
}

/** Where to draw the candle and its four price labels. */
export const candleGeometry = (shape: CandleShape): CandleGeometry => {
  const { open, close, high, low } = toCandle(shape)
  const centerX = GLYPH_WIDTH / 2
  const bodyX = centerX - GLYPH_BODY_WIDTH / 2
  const bodyTop = priceToY(Math.max(open, close))
  const bodyBottom = priceToY(Math.min(open, close))

  return {
    isUp: close >= open,
    centerX,
    highY: priceToY(high),
    lowY: priceToY(low),
    bodyX,
    bodyY: bodyTop,
    bodyWidth: GLYPH_BODY_WIDTH,
    bodyHeight: Math.max(2, bodyBottom - bodyTop),
    labels: [
      {
        id: 'maximo',
        text: `High ${formatPrice(high)}`,
        x: centerX,
        y: priceToY(high) - 8,
        anchor: 'middle',
      },
      {
        id: 'minimo',
        text: `Low ${formatPrice(low)}`,
        x: centerX,
        y: priceToY(low) + 16,
        anchor: 'middle',
      },
      {
        id: 'apertura',
        text: `Open ${formatPrice(open)}`,
        x: bodyX - 8,
        y: priceToY(open) + 4,
        anchor: 'end',
      },
      {
        id: 'cierre',
        text: `Close ${formatPrice(close)}`,
        x: bodyX + GLYPH_BODY_WIDTH + 8,
        y: priceToY(close) + 4,
        anchor: 'start',
      },
    ],
  }
}

/* ── timeframes ── */

export const findTimeframe = (id: TimeframeId) =>
  TIMEFRAMES.find((item) => item.value === id) ?? TIMEFRAMES[0]

export const timeframeLabel = (id: TimeframeId) => {
  const { label } = findTimeframe(id)
  const count = timeframeScene(id).bars.length
  return `${formatNumber(count)} candles of ${label} over the same stretch of prices`
}

/* ── patterns ── */

export const findPattern = (id: PatternId) =>
  PATTERNS.find((pattern) => pattern.id === id) ?? PATTERNS[0]

/** The pattern's name on Spanish-language platforms. */
export const spanishName = (id: PatternId) => findSpanishPattern(id).name

export const filterPatterns = (filter: PatternFilter) =>
  PATTERNS.filter(
    (pattern) =>
      FILTER_SIZES[filter] === null || pattern.candles === FILTER_SIZES[filter],
  )

export const buildPatternChips = (
  filter: PatternFilter,
  activeId: PatternId,
  onSelect: (id: PatternId) => void,
): PatternChip[] =>
  filterPatterns(filter).map((pattern) => ({
    id: pattern.id,
    name: pattern.name,
    isActive: pattern.id === activeId,
    onSelect: () => onSelect(pattern.id),
  }))

export const candleCountLabel = (count: number) =>
  count === 1 ? '1 candle' : `${count} candles`

export const patternChartLabel = (id: PatternId) => {
  const pattern = findPattern(id)
  return `Candlestick chart with the ${pattern.name} pattern highlighted. ${pattern.shape}`
}

/* ── the same hammer, two outcomes ── */

const confirmedHammer = (): Scenario => {
  const tape = new Tape(100, 31)
  tape.to(96, 5).dipTo(94.6, 0.4)
  const firstLow = tape.i
  const support = tape.last.l
  tape.to(101, 6).to(95.9, 6)
  const open = tape.c - 0.25
  tape.bar({
    gap: -0.25,
    body: 0.35,
    up: 0.06,
    dn: open - support,
    vol: 1.8,
  })
  const hammer = tape.i
  tape.bar({ gap: 0.1, body: 1.4, up: 0.15, dn: 0.1, vol: 1.5 })
  const confirmation = tape.i
  tape.to(102.5, 6)

  return {
    bars: tape.bars,
    focus: [[hammer, confirmation]],
    levels: [{ price: support, label: 'Support', tone: 'bull', dashed: true }],
    markers: [
      { at: firstLow, side: 'under', text: 'Earlier low', tone: 'neutral' },
      { at: hammer, side: 'under', text: 'Hammer', tone: 'bull' },
      { at: confirmation, side: 'over', text: 'Confirms', tone: 'bull' },
    ],
    panes: [{ kind: 'volume' }],
  }
}

const failedHammer = (): Scenario => {
  const tape = new Tape(100, 37)
  tape.to(103, 5).to(97.4, 7)
  tape.bar({ gap: -0.25, body: 0.35, up: 0.06, dn: 1.9, vol: 0.8 })
  const hammer = tape.i
  const low = tape.last.l
  tape.bar({ gap: -0.1, body: -1.3, up: 0.1, dn: 0.4, vol: 1.4 })
  tape.bar({ gap: -0.1, body: -0.9, up: 0.15, dn: 0.2, vol: 1.3 })
  const breakdown = tape.i
  tape.to(91.5, 6)

  return {
    bars: tape.bars,
    focus: [[hammer, breakdown]],
    levels: [
      {
        price: low,
        label: 'Hammer low',
        tone: 'bear',
        dashed: true,
      },
    ],
    markers: [
      { at: hammer, side: 'under', text: 'Hammer', tone: 'neutral' },
      { at: breakdown, side: 'over', text: 'Closes below', tone: 'bear' },
    ],
    panes: [{ kind: 'volume' }],
  }
}

const CONTEXT_SCENES: Record<ContextKind, Scenario> = {
  confirmado: confirmedHammer(),
  fallido: failedHammer(),
}

export const contextScene = (kind: ContextKind) => CONTEXT_SCENES[kind]

/* ── the drill ── */

export const buildDrillOptions = (
  round: DrillRound,
  picked: PatternId | null,
  onPick: (id: PatternId) => void,
): DrillOption[] =>
  round.options.map((id) => ({
    id,
    name: findPattern(id).name,
    state:
      picked === null
        ? 'idle'
        : id === round.answer
          ? 'correct'
          : id === picked
            ? 'wrong'
            : 'idle',
    isDisabled: picked !== null,
    onSelect: () => onPick(id),
  }))

export const drillStats = (
  right: number,
  total: number,
  streak: number,
): StatItem[] => [
  { id: 'aciertos', label: 'Correct', value: `${right} of ${total}` },
  {
    id: 'racha',
    label: 'Streak',
    value: formatNumber(streak),
    tone: streak >= 3 ? 'good' : 'default',
  },
]

export const drillFeedback = (round: DrillRound, picked: PatternId | null) => {
  if (picked === null) return ''
  const pattern = findPattern(round.answer)
  return picked === round.answer
    ? `Correct: ${pattern.name}. ${pattern.meaning}`
    : `It was ${pattern.name}. ${pattern.shape}`
}
