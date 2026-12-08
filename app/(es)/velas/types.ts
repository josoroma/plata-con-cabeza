import type { ChoiceOption, StatItem, StatTone } from '@/lib/controls/types'
import type { BarSpec } from '@/lib/market/tape'
import type { Scenario } from '@/lib/market/types'
import type { OptionState } from '@/lib/quiz/types'

export type PatternId =
  | 'doji'
  | 'peonza'
  | 'marubozu'
  | 'martillo'
  | 'hombre-colgado'
  | 'estrella-fugaz'
  | 'envolvente-alcista'
  | 'envolvente-bajista'
  | 'harami'
  | 'pauta-penetrante'
  | 'nube-oscura'
  | 'estrella-de-la-manana'
  | 'estrella-del-atardecer'
  | 'tres-soldados'

export type PatternBias = 'alcista' | 'bajista' | 'indecisión'

export type Pattern = {
  id: PatternId
  name: string
  /** The name most platforms and English-language material use. */
  english: string
  candles: 1 | 2 | 3
  bias: PatternBias
  /** How to recognise it. */
  shape: string
  /** What it suggests, and after what kind of move. */
  meaning: string
  /** When to distrust it. */
  caution: string
}

/** How to draw a pattern on a synthetic tape. */
export type PatternRecipe = {
  /** The move that comes before the pattern. */
  lead: 'down' | 'up' | 'flat'
  seed: number
  /** The pattern itself, one spec per candle. */
  bars: BarSpec[]
  /** Candles drawn right after the pattern, such as a confirmation. */
  after?: BarSpec[]
  /** Net move over the closing bars; 0 means sideways. */
  follow: number
  /** Flip the finished scene to get the bearish twin. */
  mirrored?: boolean
}

export type PatternFilter = 'todas' | 'una' | 'dos' | 'tres'

export type PatternChip = {
  id: PatternId
  name: string
  isActive: boolean
  onSelect: () => void
}

export type CandleFieldId = 'open' | 'close' | 'upper' | 'lower'

/** A candle described the way the builder's sliders do. */
export type CandleShape = Record<CandleFieldId, number>

export type CandleReading = {
  name: string
  tone: StatTone
  text: string
}

export type CandleLabel = {
  id: string
  text: string
  x: number
  y: number
  anchor: 'start' | 'middle' | 'end'
}

/** Coordinates for drawing one candle inside the glyph's viewBox. */
export type CandleGeometry = {
  isUp: boolean
  centerX: number
  highY: number
  lowY: number
  bodyX: number
  bodyY: number
  bodyWidth: number
  bodyHeight: number
  labels: CandleLabel[]
}

export type CandleGlyphProps = {
  geometry: CandleGeometry
  /** Read by assistive tech in place of the drawing. */
  label: string
}

export type TimeframeId = 'm5' | 'm15' | 'h1'

export type Timeframe = ChoiceOption<TimeframeId> & {
  /** How many 5-minute bars make one candle. */
  group: number
  reading: string
}

export type ContextKind = 'confirmado' | 'fallido'

export type DrillRound = {
  answer: PatternId
  options: PatternId[]
}

export type DrillOption = {
  id: PatternId
  name: string
  state: OptionState
  isDisabled: boolean
  onSelect: () => void
}

export type DrillView = {
  scenario: Scenario
  options: DrillOption[]
  stats: StatItem[]
}
