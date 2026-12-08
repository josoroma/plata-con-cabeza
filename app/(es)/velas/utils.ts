import {
  DRILL_CHOICES,
  FILTER_SIZES,
  FOLLOW_BARS,
  GLYPH_BODY_WIDTH,
  GLYPH_BOTTOM,
  GLYPH_MAX_PRICE,
  GLYPH_MIN_PRICE,
  GLYPH_TOP,
  GLYPH_WIDTH,
  LEAD_BARS,
  PATTERN_RECIPES,
  PATTERNS,
  TIMEFRAMES,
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
import type { StatItem } from '@/lib/controls/types'
import {
  formatNumber,
  formatPercent,
  formatPrice,
  formatSignedPercent,
} from '@/lib/format/utils'
import { Tape, mirror } from '@/lib/market/tape'
import type { Bar, Scenario } from '@/lib/market/types'
import { seeded, shuffle } from '@/lib/sim/random'

/* ── the candle builder ── */

export const toCandle = ({ open, close, upper, lower }: CandleShape) => ({
  open,
  close,
  high: Math.max(open, close) + upper,
  low: Math.min(open, close) - lower,
})

/** Names the candle the sliders describe and says what it shows. */
export const readCandle = (shape: CandleShape): CandleReading => {
  const body = Math.abs(shape.close - shape.open)
  const range = body + shape.upper + shape.lower
  const isUp = shape.close >= shape.open

  if (range === 0)
    return {
      name: 'Sin movimiento',
      tone: 'default',
      text: 'Los cuatro precios coinciden: nadie movió el precio en todo el periodo.',
    }

  const share = body / range

  if (share < 0.08) {
    if (shape.lower > shape.upper * 2)
      return {
        name: 'Doji libélula',
        tone: 'accent',
        text: 'Abrió y cerró cerca del máximo después de visitar precios mucho más bajos. Los vendedores perdieron todo el terreno que habían ganado.',
      }
    if (shape.upper > shape.lower * 2)
      return {
        name: 'Doji lápida',
        tone: 'accent',
        text: 'Abrió y cerró cerca del mínimo después de subir. Los compradores no sostuvieron nada del avance.',
      }
    return {
      name: 'Doji',
      tone: 'accent',
      text: 'Apertura y cierre casi iguales: compradores y vendedores terminaron empatados.',
    }
  }

  if (share <= 0.35) {
    if (shape.lower >= body * 2 && shape.upper <= body * 0.6)
      return {
        name: 'Forma de martillo',
        tone: 'accent',
        text: 'Cuerpo arriba y mecha inferior larga. Después de una caída es un martillo; después de una subida, un hombre colgado.',
      }
    if (shape.upper >= body * 2 && shape.lower <= body * 0.6)
      return {
        name: 'Forma de estrella fugaz',
        tone: 'accent',
        text: 'Cuerpo abajo y mecha superior larga. Después de una subida es una estrella fugaz; después de una caída, un martillo invertido.',
      }
    return {
      name: 'Peonza',
      tone: 'default',
      text: 'Cuerpo pequeño con mechas a ambos lados: el precio se movió bastante y terminó cerca de donde empezó.',
    }
  }

  if (shape.upper + shape.lower <= range * 0.06)
    return isUp
      ? {
          name: 'Marubozu alcista',
          tone: 'good',
          text: 'Sin mechas: abrió en el mínimo y cerró en el máximo. Los compradores mandaron todo el periodo.',
        }
      : {
          name: 'Marubozu bajista',
          tone: 'bad',
          text: 'Sin mechas: abrió en el máximo y cerró en el mínimo. Los vendedores mandaron todo el periodo.',
        }

  return isUp
    ? {
        name: 'Vela alcista',
        tone: 'good',
        text: `El cierre quedó por encima de la apertura y el cuerpo ocupa el ${formatPercent(share, 0)} del recorrido. Cuanto mayor es esa proporción, más clara fue la ventaja de los compradores.`,
      }
    : {
        name: 'Vela bajista',
        tone: 'bad',
        text: `El cierre quedó por debajo de la apertura y el cuerpo ocupa el ${formatPercent(share, 0)} del recorrido. Cuanto mayor es esa proporción, más clara fue la ventaja de los vendedores.`,
      }
}

export const candleStats = (shape: CandleShape): StatItem[] => {
  const { open, close, high, low } = toCandle(shape)
  const range = high - low
  const change = (close - open) / open

  return [
    { id: 'maximo', label: 'Máximo', value: formatPrice(high) },
    { id: 'minimo', label: 'Mínimo', value: formatPrice(low) },
    {
      id: 'cuerpo',
      label: 'Cuerpo',
      value: formatPercent(range ? Math.abs(close - open) / range : 0, 0),
      hint: 'Del recorrido total',
    },
    {
      id: 'variacion',
      label: 'Variación',
      value: formatSignedPercent(change, 2),
      tone: change > 0 ? 'good' : change < 0 ? 'bad' : 'default',
      hint: 'De apertura a cierre',
    },
  ]
}

export const priceToY = (price: number) =>
  GLYPH_BOTTOM -
  ((price - GLYPH_MIN_PRICE) / (GLYPH_MAX_PRICE - GLYPH_MIN_PRICE)) *
    (GLYPH_BOTTOM - GLYPH_TOP)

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
        text: `Máximo ${formatPrice(high)}`,
        x: centerX,
        y: priceToY(high) - 8,
        anchor: 'middle',
      },
      {
        id: 'minimo',
        text: `Mínimo ${formatPrice(low)}`,
        x: centerX,
        y: priceToY(low) + 16,
        anchor: 'middle',
      },
      {
        id: 'apertura',
        text: `Apertura ${formatPrice(open)}`,
        x: bodyX - 8,
        y: priceToY(open) + 4,
        anchor: 'end',
      },
      {
        id: 'cierre',
        text: `Cierre ${formatPrice(close)}`,
        x: bodyX + GLYPH_BODY_WIDTH + 8,
        y: priceToY(close) + 4,
        anchor: 'start',
      },
    ],
  }
}

/* ── timeframes ── */

/** Ten hours of 5-minute bars, always the same. */
const INTRADAY = new Tape(100, 41)
  .to(103.2, 30)
  .to(100.8, 20)
  .chop(14, 0.4)
  .to(105.4, 30)
  .to(103.6, 26).bars

/** Merges every `size` bars into one, the way a longer timeframe does. */
export const aggregateBars = (bars: Bar[], size: number): Bar[] =>
  Array.from({ length: Math.ceil(bars.length / size) }, (_, index) => {
    const group = bars.slice(index * size, (index + 1) * size)
    return {
      o: group[0].o,
      c: group[group.length - 1].c,
      h: Math.max(...group.map((bar) => bar.h)),
      l: Math.min(...group.map((bar) => bar.l)),
      v: group.reduce((sum, bar) => sum + bar.v, 0),
    }
  })

export const findTimeframe = (id: TimeframeId) =>
  TIMEFRAMES.find((item) => item.value === id) ?? TIMEFRAMES[0]

const timeframeScenes = new Map<TimeframeId, Scenario>()

/** The same ten hours, grouped into candles of the chosen length. */
export const timeframeScene = (id: TimeframeId): Scenario => {
  const cached = timeframeScenes.get(id)
  if (cached) return cached
  const scene = { bars: aggregateBars(INTRADAY, findTimeframe(id).group) }
  timeframeScenes.set(id, scene)
  return scene
}

export const timeframeLabel = (id: TimeframeId) => {
  const { label } = findTimeframe(id)
  const count = timeframeScene(id).bars.length
  return `${formatNumber(count)} velas de ${label} sobre el mismo tramo de precios`
}

/* ── patterns ── */

const startTape = (lead: 'down' | 'up' | 'flat', seed: number) => {
  const tape = new Tape(100, seed)
  if (lead === 'down') return tape.to(94, LEAD_BARS)
  if (lead === 'up') return tape.to(106, LEAD_BARS)
  return tape.chop(LEAD_BARS, 0.5)
}

const buildPatternScene = (id: PatternId): Scenario => {
  const recipe = PATTERN_RECIPES[id]
  const tape = startTape(recipe.lead, recipe.seed)
  const first = tape.i + 1
  recipe.bars.forEach((spec) => tape.bar(spec))
  const last = tape.i
  recipe.after?.forEach((spec) => tape.bar(spec))
  if (recipe.follow === 0) tape.chop(FOLLOW_BARS, 0.5)
  else tape.to(tape.c + recipe.follow, FOLLOW_BARS)
  const scene: Scenario = { bars: tape.bars, focus: [[first, last]] }
  return recipe.mirrored ? mirror(scene) : scene
}

const patternScenes = new Map<PatternId, Scenario>()

/** A short chart with the pattern highlighted and its context dimmed. */
export const patternScene = (id: PatternId): Scenario => {
  const cached = patternScenes.get(id)
  if (cached) return cached
  const scene = buildPatternScene(id)
  patternScenes.set(id, scene)
  return scene
}

export const findPattern = (id: PatternId) =>
  PATTERNS.find((pattern) => pattern.id === id) ?? PATTERNS[0]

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
  count === 1 ? '1 vela' : `${count} velas`

export const patternChartLabel = (id: PatternId) => {
  const pattern = findPattern(id)
  return `Gráfico de velas con el patrón ${pattern.name} resaltado. ${pattern.shape}`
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
    levels: [{ price: support, label: 'Soporte', tone: 'bull', dashed: true }],
    markers: [
      { at: firstLow, side: 'under', text: 'Mínimo previo', tone: 'neutral' },
      { at: hammer, side: 'under', text: 'Martillo', tone: 'bull' },
      { at: confirmation, side: 'over', text: 'Confirma', tone: 'bull' },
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
        label: 'Mínimo del martillo',
        tone: 'bear',
        dashed: true,
      },
    ],
    markers: [
      { at: hammer, side: 'under', text: 'Martillo', tone: 'neutral' },
      { at: breakdown, side: 'over', text: 'Cierra debajo', tone: 'bear' },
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

const DRILL_ORDER = shuffle(
  PATTERNS.map((pattern) => pattern.id),
  seeded(5),
)

/** Round `turn` of the drill. The sequence is fixed, so server and browser agree. */
export const buildRound = (turn: number): DrillRound => {
  const random = seeded(turn * 7919)
  const answer = DRILL_ORDER[(turn - 1) % DRILL_ORDER.length]
  const others = shuffle(
    DRILL_ORDER.filter((id) => id !== answer),
    random,
  ).slice(0, DRILL_CHOICES - 1)

  return { answer, options: shuffle([answer, ...others], random) }
}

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
  { id: 'aciertos', label: 'Aciertos', value: `${right} de ${total}` },
  {
    id: 'racha',
    label: 'Racha',
    value: formatNumber(streak),
    tone: streak >= 3 ? 'good' : 'default',
  },
]

export const drillFeedback = (round: DrillRound, picked: PatternId | null) => {
  if (picked === null) return ''
  const pattern = findPattern(round.answer)
  return picked === round.answer
    ? `Correcto: ${pattern.name}. ${pattern.meaning}`
    : `Era ${pattern.name}. ${pattern.shape}`
}
