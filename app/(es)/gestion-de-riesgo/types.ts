import type { ChangeEvent } from 'react'

import type { ChartColor, ChartDatum, ChartSeries } from '@/lib/charts/types'
import type { ChoiceOption, StatItem } from '@/lib/controls/types'
import type { ValueFormat } from '@/lib/format/types'

/* ── pieces shared by the figures of this lesson ── */

export type LegendEntry = {
  id: string
  label: string
  color: ChartColor
  dashed?: boolean
}

export type SeriesLegendProps = {
  items: LegendEntry[]
}

export type NumberFieldProps = {
  label: string
  /** Raw text of the input, so the reader can clear it while typing. */
  value: string
  step: number
  /** Currency symbol or unit shown before the number. */
  prefix?: string
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
}

/** What a chart needs when a figure swaps between two views. */
export type ChartView = {
  label: string
  data: ChartDatum[]
  series: ChartSeries[]
  legend: LegendEntry[]
}

/** Chart, headline numbers and reading of the view on screen. */
export type ViewPanel = {
  chart: ChartView
  stats: StatItem[]
  reading: string
}

/* ── stops ── */

/** Prices of the gap example, shared by the chart, the prose and the quiz. */
export type GapExample = {
  entry: number
  stop: number
  /** Opening price of the session after the gap. */
  open: number
}

/* ── position size ── */

export type CurrencyId = 'dollars' | 'colones'

export type SizerFieldId = 'account' | 'entry' | 'stop' | 'commission'

export type SizerInputs = Record<SizerFieldId, string>

export type Currency = ChoiceOption<CurrencyId> & {
  format: ValueFormat
  symbol: string
  /** Arrow-key step of each field, in this currency. */
  steps: Record<SizerFieldId, number>
  defaults: SizerInputs
}

export type SizerFieldDefinition = {
  id: SizerFieldId
  label: string
}

export type SizerField = NumberFieldProps & {
  id: SizerFieldId
}

export type ChangeSizerField = (id: SizerFieldId, value: string) => void

export type PositionInput = {
  account: number
  /** Share of the account risked on the trade, as a fraction. */
  risk: number
  entry: number
  stop: number
  /** Round-trip commissions, in money. */
  commission: number
}

export type PositionStatus =
  'ok' | 'apalancada' | 'sin-unidades' | 'sin-distancia' | 'incompleto'

export type PositionSize = {
  status: PositionStatus
  /** A stop above the entry describes a short sale. */
  side: 'compra' | 'venta'
  /** Money the rule allows to lose on this trade. */
  budget: number
  /** Loss per unit if the stop fills at its price. */
  distance: number
  /** The same distance as a share of the entry price. */
  distanceShare: number
  /** Units before rounding down. */
  exactUnits: number
  units: number
  /** Units times the entry price. */
  value: number
  /** Loss at the stop, commissions included. */
  atRisk: number
  riskShare: number
  /** Position value over the account; above 1 it needs leverage. */
  accountShare: number
  /** The most units the account can pay for without borrowing. */
  cashUnits: number
  cashRisk: number
}

/* ── loss and recovery ── */

export type RecoveryFieldId = 'loss' | 'rate'

export type RecoveryValues = Record<RecoveryFieldId, number>

export type IndexDrawdown = {
  id: string
  label: string
  period: string
  /** Fall from the month-end high to the month-end low, as a fraction. */
  loss: number
  recovery: string
}

/* ── losing streaks and risk of ruin ── */

export type StreakFieldId =
  'winRate' | 'payoff' | 'risk' | 'trades' | 'streak' | 'drawdown'

export type StreakValues = Record<StreakFieldId, number>

export type StreakView = 'abanico' | 'comparacion'

export type StreakRuns = {
  /** Sample paths and percentile bands, thinned for the chart. */
  fan: ChartDatum[]
  /** Share of runs whose deepest fall reached the chosen drawdown. */
  hitShare: number
  /** Ending value of the middle run; the account starts at 100. */
  median: number
  p10: number
  p90: number
}

export type DuelSide = {
  final: number
  drawdown: number
}

/** One sequence of wins and losses run at two risk sizes. */
export type SequenceDuel = {
  data: ChartDatum[]
  wins: number
  losses: number
  longestStreak: number
  low: DuelSide
  high: DuelSide
}

/* ── leverage and liquidation ── */

export type LeverageFieldId = 'leverage' | 'maintenance'

export type LeverageValues = Record<LeverageFieldId, number>

export type ProtectionId = 'sin' | 'con'

export type LeverageInput = LeverageValues & {
  /** Negative balance protection: the account cannot end below zero. */
  isProtected: boolean
}

export type LeverageRun = {
  data: ChartDatum[]
  /** Adverse move from the entry that triggers the margin call. */
  callDrop: number
  /** Adverse move that takes the account to zero. */
  wipeDrop: number
  /** What would be left if the position closed exactly at the call level. */
  equityAtCall: number
  /** Session of the forced sale, or null when the position survives. */
  liquidatedAt: number | null
  /** How far below the entry the price was at the forced sale. */
  liquidationDrop: number
  /** True when the forced sale happened on the session that opened with a gap. */
  isGap: boolean
  /** Account at liquidation before any protection, as a share of the deposit. */
  rawEquity: number
  finalEquity: number
  unleveredFinal: number
  /** Deepest fall of the example path. */
  maxDrop: number
}

/* ── Kelly ── */

export type KellyFieldId = 'winRate' | 'payoff'

export type KellyValues = Record<KellyFieldId, number>

export type KellySummary = {
  /** Growth-optimal fraction; zero when the method has no edge. */
  full: number
  half: number
  /** Growth at half Kelly over growth at full Kelly. */
  halfShare: number
  /** Fraction beyond which long-run growth turns negative. */
  zero: number
  /** Win rate a few points lower, to show how fragile the estimate is. */
  shiftedRate: number
  shiftedFull: number
  /** Growth of betting today's Kelly if the lower win rate were the true one. */
  shiftedGrowth: number
}

/* ── journal ── */

export type JournalTrade = {
  id: number
  /** Result in multiples of the money risked. */
  r: number
}

export type JournalSummary = {
  count: number
  wins: number
  winRate: number
  /** Average R per trade. */
  expectancy: number
  total: number
  averageWin: number
  averageLoss: number
  worst: number
}

export type JournalTone = 'win' | 'loss' | 'flat'

export type JournalRow = {
  id: number
  text: string
  tone: JournalTone
  removeLabel: string
  onRemove: () => void
}

export type QuickAdd = {
  id: string
  text: string
  onSelect: () => void
}

/* ── regulator figures ── */

export type LossFigure = {
  id: string
  who: string
  what: string
  period: string
  /** Share of retail clients or accounts that lost money. */
  low: number
  /** Upper end when the source gives a range. */
  high?: number
  /** The source says "more than". */
  isFloor?: boolean
}
