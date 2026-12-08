import type { ChangeEvent } from 'react'

import type { ChartDatum, ChartSeries } from '@/lib/charts/types'
import type { ChoiceOption, StatItem } from '@/lib/controls/types'
import type { BarSpec } from '@/lib/market/tape'
import type { Bar, Scenario } from '@/lib/market/types'
import type { OptionState } from '@/lib/quiz/types'

/* ── styles and the cost of frequency ── */

export type StyleId = 'posicion' | 'swing' | 'intradia' | 'scalping'

/** An example trading frequency for a holding period; an assumption, not a statistic. */
export type StyleFrequency = {
  id: StyleId
  label: string
  /** Round trips per month. */
  trades: number
}

export type FrequencyFieldId =
  'trades' | 'commission' | 'spread' | 'account' | 'position'

export type FrequencyInput = Record<FrequencyFieldId, number>

export type FrequencyCost = {
  /** Dollars the position moves on each round trip. */
  positionSize: number
  /** Two commissions plus the spread, in dollars. */
  perTrade: number
  /** The same cost as a fraction of the position. */
  perTradeShare: number
  tradesPerYear: number
  perYear: number
  /** Yearly cost as a fraction of the account: the return needed to break even. */
  hurdle: number
}

/* ── a synthetic tape described as data ── */

export type TapeLeg =
  | { kind: 'to'; target: number; bars: number }
  | { kind: 'chop'; bars: number; size: number }
  | { kind: 'bar'; spec: BarSpec }

export type TapeRecipe = {
  start: number
  seed: number
  legs: TapeLeg[]
}

/* ── the six parts of a strategy ── */

export type AnatomyPartId =
  'mercado' | 'setup' | 'disparador' | 'stop' | 'salida' | 'tamano'

export type AnatomyPart = {
  id: AnatomyPartId
  label: string
  /** The rule as it would be written in a plan. */
  rule: string
}

/** The single trade the written rules produce on the example tape. */
export type AnatomyTrade = {
  /** Highest bar before the pullback. */
  peakAt: number
  /** Lowest bar of the pullback. */
  lowAt: number
  /** Bar whose close fires the entry. */
  triggerAt: number
  entryAt: number
  entry: number
  stop: number
  target: number
  exitAt: number
  exit: number
  /** Dollars at risk per share between the entry and the stop. */
  risk: number
  shares: number
  /** Result of the trade in multiples of the risk. */
  result: number
}

/* ── strategy versus market ── */

export type StrategyId = 'tendencia' | 'ruptura' | 'reversion'

export type RegimeId = 'tendencia' | 'rango' | 'volatil'

export type StrategyOption = ChoiceOption<StrategyId> & {
  /** The rule in plain words, as it would be written in a plan. */
  rule: string
}

export type RegimeOption = ChoiceOption<RegimeId> & {
  description: string
}

/** Bar-by-bar entry and exit conditions, known at each close. */
export type RuleSignals = {
  enter: boolean[]
  exit: boolean[]
  /** Fraction below the entry at which a close forces the exit. */
  stop: number | null
  lines: Scenario['lines']
}

export type Trade = {
  /** Index of the bar whose open filled the entry. */
  entryAt: number
  exitAt: number
  entry: number
  exit: number
  /** Return of the trade as a fraction, before costs. */
  change: number
  /** Still open on the last bar and valued at its close. */
  isOpen: boolean
}

export type BacktestSummary = {
  trades: number
  wins: number
  winRate: number
  /** Sum of the trades' returns, as a fraction. */
  total: number
  worst: number
}

export type StrategyRun = {
  bars: Bar[]
  signals: RuleSignals
  trades: Trade[]
  summary: BacktestSummary
}

export type StrategyView = {
  rule: string
  description: string
  scenario: Scenario
  stats: StatItem[]
  reading: string
  label: string
}

/* ── orders ── */

export type OrderTypeId =
  'mercado' | 'limite' | 'stop' | 'stop-limite' | 'bracket'

export type OrderFieldId =
  'limite' | 'stop' | 'stopLimite' | 'bracketStop' | 'bracketTarget'

export type OrderTapeId = 'entrada' | 'bracket'

export type OrderType = ChoiceOption<OrderTypeId> & {
  /** What the order says, in one sentence. */
  summary: string
  /** Sliders this order needs. */
  fields: OrderFieldId[]
  tape: OrderTapeId
}

export type OrderValues = Record<OrderFieldId, number>

export type OrderFill = {
  /** Index of the bar where it filled. */
  at: number
  price: number
}

export type OrderExit = OrderFill & {
  reason: 'stop' | 'objetivo'
  /** True when the bar opened beyond the exit price. */
  isGap: boolean
}

export type OrderOutcome = {
  /** The price the reader asked for; for a market order, the last price seen. */
  wanted: number
  /** Bar where a stop or stop-limit woke up. */
  triggeredAt: number | null
  entry: OrderFill | null
  exit: OrderExit | null
  /** Close of the last bar on screen. */
  lastClose: number
}

/** How far the reader has stepped, remembered per order type. */
export type OrderStep = {
  type: OrderTypeId
  revealed: number
}

export type OrderView = {
  summary: string
  fieldIds: OrderFieldId[]
  scenario: Scenario
  stats: StatItem[]
  reading: string
  label: string
  /** Bars that can still be revealed after the order is placed. */
  total: number
  progress: string
}

/* ── expectancy ── */

export type ExpectancyFieldId =
  'winRate' | 'avgWin' | 'avgLoss' | 'cost' | 'trades'

export type ExpectancyInput = Record<ExpectancyFieldId, number>

export type ExpectancyResult = {
  /** Average result per trade after costs, in R. */
  net: number
  /** Win rate at which the result is zero, with and without costs. */
  breakeven: number
  breakevenNoCost: number
  /** Simulated accounts that end below where they started. */
  below: number
  belowShare: number
  /** Median ending value of an account that starts at EQUITY_START. */
  median: number
  data: ChartDatum[]
  series: ChartSeries[]
}

/* ── backtest drill ── */

export type TrapId =
  'muestra' | 'sobreajuste' | 'anticipacion' | 'supervivencia'

export type Trap = {
  id: TrapId
  name: string
}

export type BacktestCase = {
  id: string
  /** The result as someone would advertise it. */
  claim: string
  trap: TrapId
  explanation: string
}

export type TrapOption = {
  id: TrapId
  name: string
  state: OptionState
  isDisabled: boolean
  onSelect: () => void
}

export type DrillScore = {
  right: number
  total: number
  streak: number
}

/* ── the written plan ── */

export type PlanFieldId =
  'mercado' | 'setup' | 'entrada' | 'stop' | 'salida' | 'tamano' | 'pausa'

export type TradingPlan = Record<PlanFieldId, string>

export type PlanFieldDefinition = {
  id: PlanFieldId
  label: string
  /** The question the field answers. */
  hint: string
  placeholder: string
}

export type PlanField = PlanFieldDefinition & {
  value: string
  isDone: boolean
  onChange: (event: ChangeEvent<HTMLTextAreaElement>) => void
}

export type PlanFieldInputProps = {
  field: PlanField
}

export type PlanRow = {
  id: PlanFieldId
  label: string
  text: string
  isDone: boolean
}

export type PlanSheetProps = {
  rows: PlanRow[]
  progress: string
}

/* ── small presentational pieces ── */

export type MarkerKeyItem = {
  id: string
  label: string
  swatch: string
}

export type MarkerKeyProps = {
  items: MarkerKeyItem[]
}
