import type { ChoiceOption, StatItem, StatTone } from '@/lib/controls/types'
import type { Scenario } from '@/lib/market/types'
import type { OptionState } from '@/lib/quiz/types'

/** One straight stretch of a synthetic series: `bars` sessions ending at `to`. */
export type Leg = {
  to: number
  bars: number
  /** Volume multiplier for the stretch. */
  vol?: number
}

/** Everything needed to rebuild the same example series on server and client. */
export type SeriesRecipe = {
  start: number
  seed: number
  legs: Leg[]
}

/* ── trend ── */

export type TrendState = 'alcista' | 'bajista' | 'lateral'

export type TrendRound = SeriesRecipe & {
  id: string
  answer: TrendState
  /** What makes this round easy to misread, shown with the feedback. */
  note?: string
}

/** A turning point of a series: the top or bottom of one leg. */
export type Swing = {
  kind: 'high' | 'low'
  at: number
  price: number
}

export type SwingDrift = 'sube' | 'baja' | 'igual'

export type TrendChoice = {
  id: TrendState
  label: string
  /** How the highs and lows behave in this state. */
  rule: string
}

export type TrendOption = {
  id: TrendState
  label: string
  state: OptionState
  isDisabled: boolean
  onSelect: () => void
}

/* ── levels ── */

export type LevelFieldId = 'level'

/** How the price behaved around one horizontal line. */
export type LevelRead = {
  price: number
  /** Bars whose swing high stopped at the line. */
  resistance: number[]
  /** Bars whose swing low stopped at the line. */
  support: number[]
  /** Bars whose close ended on the other side of the line. */
  crossings: { at: number; dir: 1 | -1 }[]
}

export type LevelVerdict = {
  name: string
  tone: StatTone
  text: string
}

export type LevelView = {
  scenario: Scenario
  stats: StatItem[]
  verdict: LevelVerdict
  label: string
}

export type BreakoutKind = 'confirmada' | 'fallida'

/** Which way a line changed roles, and how often it held on each side. */
export type RoleChange = {
  /** 1 when the price closed above the line, -1 when it closed below. */
  dir: 1 | -1
  before: number
  after: number
}

/* ── moving averages ── */

export type AverageKind = 'sma' | 'ema'

export type MarketId = 'tendencia' | 'lateral'

export type MarketOption = ChoiceOption<MarketId> & {
  /** What this kind of market does to a crossover rule. */
  averageNote: string
  /** What this kind of market does to an overbought reading. */
  rsiNote: string
}

export type AverageFieldId = 'fast' | 'slow' | 'cost'

export type AverageSettings = {
  market: MarketId
  kind: AverageKind
  fast: number
  slow: number
  /** Fraction of the amount paid on every purchase and every sale. */
  cost: number
}

/** An indicator aligned bar for bar with the closes; null during warm-up. */
export type IndicatorLine = (number | null)[]

export type Crossing = { at: number; dir: 1 | -1 }

/** One purchase made by a crossover rule and how it ended. */
export type Trade = {
  entryAt: number
  entry: number
  /** Null while the position is still open at the end of the series. */
  exitAt: number | null
  exit: number
  /** Gain as a fraction of the amount put in, after costs. */
  gain: number
}

/** A purchase still held: when, at what price and with how much capital. */
export type OpenPosition = {
  at: number
  price: number
  stake: number
}

export type CrossoverResult = {
  signals: Crossing[]
  trades: Trade[]
  /** Value of one unit of capital after each session. */
  equity: number[]
  /** Closed trades that lost money: bought, then sold lower. */
  whipsaws: number
  closed: number
  /** Gain of the rule over the whole series, after costs. */
  result: number
}

export type AverageView = {
  scenario: Scenario
  stats: StatItem[]
  reading: string
  label: string
}

/* ── oscillators ── */

export type RsiFieldId = 'period'

export type RsiEntry = {
  at: number
  /** Whether the close was higher `RSI_HORIZON` sessions later; null near the end. */
  isHigherLater: boolean | null
}

export type RsiRead = {
  /** Sessions with a value, after the warm-up. */
  measured: number
  overbought: number
  oversold: number
  /** Each time the line crossed above the overbought mark. */
  entries: RsiEntry[]
  /** Each time the line crossed below the oversold mark. */
  dips: number[]
  /** How much higher the close still went after the first overbought entry. */
  peakAfterFirst: number | null
}

export type RsiView = {
  scenario: Scenario
  stats: StatItem[]
  reading: string
  label: string
}

export type DivergenceKind = 'giro' | 'continua'

/* ── overfitting ── */

export type BreadthId = 'pocas' | 'medianas' | 'muchas'

export type Breadth = ChoiceOption<BreadthId> & {
  kinds: AverageKind[]
  fasts: number[]
  slows: number[]
}

export type Pair = {
  kind: AverageKind
  fast: number
  slow: number
}

/** One combination tried during the search, scored on each half. */
export type PairScore = Pair & {
  train: number
  test: number
}

export type OverfitRun = {
  /** Which example series this is, counting from 1. */
  run: number
  tested: number
  best: PairScore
  /** Buy and hold over the same halves. */
  holdTrain: number
  holdTest: number
  /** How many of the tested combinations made money in the first half. */
  winners: number
}

export type OverfitTally = {
  runs: number
  meanTrain: number
  meanTest: number
  /** Series where the chosen pair also made money in the second half. */
  repeated: number
  /** Series where the chosen pair beat buy and hold in the second half. */
  beatHold: number
}

export type OverfitView = {
  scenario: Scenario
  stats: StatItem[]
  reading: string
  tally: string
  label: string
}

/* ── evidence ── */

/** One calendar period of the trend-following index, as reported in the press. */
export type TrendIndexPeriod = {
  id: string
  label: string
  /** Return as a fraction. */
  value: number
  /** Decimals the source reports. */
  digits: number
  /** True when the sources give a rounded or disputed figure. */
  isApproximate: boolean
  note: string
}
