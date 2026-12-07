import type { ChartDatum } from '@/lib/charts/types'
import type { ChoiceOption, StatItem } from '@/lib/controls/types'
import type { CompareColumn, CompareRow } from '@/lib/course/types'
import type { Bar, Scenario } from '@/lib/market/types'

/* ── momentum ranker ── */

export type LookbackId = '3' | '6' | '12'

export type MomentumRuleId = 'serie' | 'transversal'

export type MomentumRule = ChoiceOption<MomentumRuleId> & {
  /** How the rule decides, for the reading under the lab. */
  name: string
}

export type RankerAsset = {
  id: string
  label: string
  /** Expected monthly return in each phase of the year (see RANKER_PHASES). */
  drifts: number[]
}

export type RankedAsset = {
  id: string
  label: string
  /** Return over the lookback, as a fraction. */
  change: number
  /** 1 is the best return of the six. */
  rank: number
  /** Held by the rule that compares each asset with its own past. */
  bySeries: boolean
  /** Held by the rule that compares the assets with each other. */
  byCross: boolean
}

export type RankerView = {
  data: ChartDatum[]
  columns: CompareColumn[]
  rows: CompareRow[]
  stats: StatItem[]
  reading: string
  label: string
}

/* ── breakout simulator ── */

export type BreakoutSeriesId = 'tendencia' | 'rango'

export type BreakoutFieldId = 'entry' | 'exit'

export type SeriesSegment = {
  bars: number
  /** Expected change per session, as a fraction. */
  drift: number
  /** Standard deviation of the change per session. */
  vol: number
}

export type BreakoutSeries = ChoiceOption<BreakoutSeriesId> & {
  seed: number
  start: number
  /** Pull back towards the starting price each session; 0 lets it wander. */
  pull: number
  segments: SeriesSegment[]
  description: string
}

export type BreakoutTrade = {
  entryAt: number
  exitAt: number
  entry: number
  exit: number
  /** Price change from entry to exit, as a fraction. */
  change: number
  /** Still open at the last session, valued at its close. */
  isOpen: boolean
}

export type BreakoutSummary = {
  trades: number
  wins: number
  winRate: number
  /** Average gain of the winning trades, as a fraction. */
  avgWin: number
  /** Average loss of the losing trades, as a positive fraction. */
  avgLoss: number
  /** Average gain over average loss; null without both. */
  payoff: number | null
  /** The account after every trade in turn, minus one. */
  growth: number
  best: number
  worst: number
}

export type BreakoutRun = {
  bars: Bar[]
  ceiling: (number | null)[]
  floor: (number | null)[]
  trades: BreakoutTrade[]
  summary: BreakoutSummary
}

export type BreakoutView = {
  scenario: Scenario
  tradeData: ChartDatum[]
  stats: StatItem[]
  reading: string
  label: string
  tradeLabel: string
  description: string
}

export type TradeKeyItem = {
  id: string
  label: string
  swatch: string
}

export type TradeKeyProps = {
  items: TradeKeyItem[]
}

/* ── volatility lab ── */

export type VolatilityFieldId = 'target' | 'window'

export type VolatilityPhase = {
  sessions: number
  /** Expected yearly return of the phase, as a fraction. */
  drift: number
  /** Yearly volatility of the phase, as a fraction. */
  vol: number
}

export type VolatilityRun = {
  /** Share of the account held in each session, from 0 to 1. */
  weights: number[]
  /** Account value with the whole account invested, session by session. */
  fixed: number[]
  /** Account value with the volatility-scaled position. */
  scaled: number[]
}

export type PathStats = {
  growth: number
  drawdown: number
  volatility: number
}

export type VolatilityView = {
  equity: ChartDatum[]
  drawdown: ChartDatum[]
  stats: StatItem[]
  reading: string
  equityLabel: string
  drawdownLabel: string
}

/* ── live record, crashes and funds ── */

export type PeriodResult = {
  id: string
  label: string
  /** Return over the period, as a fraction. */
  value: number
  /** Decimals the source supports; 2 when omitted. */
  digits?: number
  /** Secondary source or a rounded figure: quoted with "cerca de". */
  isApproximate?: boolean
}

export type MixStats = {
  /** Yearly return, as a fraction. */
  growth: number
  volatility: number
  drawdown: number
  sharpe: number
}

export type FundId = 'dbmf' | 'kmlm' | 'cta' | 'mtum'

export type Fund = {
  id: FundId
  ticker: string
  holds: string
  /** Yearly expense ratio the reader pays, as a fraction. */
  fee: number
  /** Expense ratio before a temporary fee waiver. */
  grossFee?: number
  /** Last day the waiver is promised (ISO). */
  waiverUntil?: string
  /** Net assets in dollars. */
  assets: number
  assetsDate: string
  /** First day of trading (ISO), when it was read. */
  since: string | null
  /** Return of 2026 to `ytdDate`, as a fraction; null when not obtained. */
  ytd: number | null
  ytdDate: string | null
  ytdNote?: string
  /** Return of the month to `assetsDate`, shown when the year's is missing. */
  lastMonth?: number
}
