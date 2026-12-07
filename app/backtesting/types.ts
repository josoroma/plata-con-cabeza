import type { ChartDatum, ChartSeries } from '@/lib/charts/types'
import type { ChoiceOption, StatItem } from '@/lib/controls/types'
import type { OptionState } from '@/lib/quiz/types'

/* ── statistics ── */

/** Inputs of the probabilistic Sharpe ratio, all per observation. */
export type SharpeTest = {
  /** Observed Sharpe ratio per observation (not annualised). */
  sharpe: number
  /** The Sharpe ratio it has to beat, per observation. */
  threshold: number
  /** Number of return observations. */
  observations: number
  /** Skewness of the returns; 0 for normal returns. */
  skew: number
  /** Kurtosis (not excess); 3 for normal returns. */
  kurtosis: number
}

/** The deflated Sharpe ratio of the best of several trials. */
export type DeflationInput = {
  /** Annualised Sharpe ratio of the chosen trial. */
  sharpe: number
  trials: number
  /** Variance of the trials' annualised Sharpe ratios. */
  variance: number
  observations: number
  skew: number
  kurtosis: number
  periodsPerYear: number
}

export type TrackRecordInput = {
  /** Annualised Sharpe ratio. */
  sharpe: number
  /** Annualised Sharpe ratio to beat; 0 asks whether the edge is real at all. */
  threshold: number
  /** Probability of a false positive the reader accepts: 0.05 for 95%. */
  alpha: number
  skew: number
  kurtosis: number
  periodsPerYear: number
}

export type HaircutInput = {
  /** Annualised Sharpe ratio. */
  sharpe: number
  observations: number
  periodsPerYear: number
  tests: number
}

export type Haircut = {
  tStat: number
  /** Two-sided p-value of the strategy tested alone. */
  pSingle: number
  /** The same p-value once the number of tests is accounted for. */
  pMultiple: number
  /** Annualised Sharpe ratio after the haircut. */
  sharpe: number
}

/* ── the metrics lab ── */

export type MetricsFieldId = 'edge' | 'volatility' | 'trades'

export type MetricsInput = Record<MetricsFieldId, number>

export type BacktestMetrics = {
  cagr: number
  volatility: number
  sharpe: number
  sortino: number
  /** Deepest fall from a running high, as a positive fraction. */
  maxDrawdown: number
  /** Infinity when the sample has no losing trade. */
  profitFactor: number
  /** Average result per trade, as a fraction of the account. */
  expectancy: number
  winRate: number
  trades: number
}

/** The range the measured Sharpe falls in nine times out of ten. */
export type SharpeBand = {
  trueSharpe: number
  low: number
  high: number
}

/* ── the overfitting lab ── */

export type OverfitFieldId = 'trials' | 'years' | 'reported'

export type OverfitInput = Record<OverfitFieldId, number>

export type NoiseSearch = {
  /** Annualised Sharpe ratio of the best trial where it was chosen. */
  inSample: number
  /** The same trial over the years that follow. */
  outOfSample: number
  /** Monthly account values: in-sample months, then the test months. */
  path: number[]
  months: number
}

/* ── the data drill ── */

export type FlawId =
  'ajustes' | 'deslistadas' | 'fechas' | 'horarios' | 'repintado' | 'ejecucion'

export type Flaw = {
  id: FlawId
  name: string
}

/** An invented backtest description with one main data flaw. */
export type DataCase = {
  id: string
  text: string
  flaw: FlawId
  explanation: string
}

export type DrillRound = {
  item: DataCase
  options: FlawId[]
}

export type DrillOption = {
  id: FlawId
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

/* ── the turnover lab ── */

export type TurnoverFieldId =
  'edge' | 'trips' | 'account' | 'commission' | 'spread'

export type TurnoverInput = Record<TurnoverFieldId, number>

export type CurrencyMode = 'dolares' | 'colones'

export type TurnoverCost = {
  /** One order's cost, as a fraction of the account. */
  perOrder: number
  /** An entry and an exit. */
  roundTrip: number
  commissionYear: number
  spreadYear: number
  currencyYear: number
  totalYear: number
  /** Gross edge minus every cost, per year. */
  net: number
  /** Round trips a year at which the net result reaches zero; null if it never pays. */
  breakEven: number | null
  /** Share of the portfolio bought each month. */
  monthlyTurnover: number
}

/* ── the bootstrap lab ── */

export type ResampleMode = 'barajar' | 'reponer'

export type TradePath = {
  /** Deepest fall from a running high of the cumulative result, in R. */
  drawdown: number
  /** Sum of all trades, in R. */
  total: number
  /** Longest run of losing trades. */
  streak: number
}

export type ResampleResult = {
  historical: TradePath
  /** One value per resample, sorted from low to high. */
  drawdowns: number[]
  totals: number[]
  streaks: number[]
}

/* ── the walk-forward diagram ── */

export type WindowKind = 'entrenar' | 'descartar' | 'probar' | 'reserva'

export type WindowKindStyle = {
  id: WindowKind
  label: string
  className: string
}

export type WindowSegment = {
  id: string
  className: string
  /** Computed geometry: left and width as percentages of the timeline. */
  style: { left: string; width: string }
}

export type WindowRow = {
  id: string
  label: string
  segments: WindowSegment[]
}

export type WindowTick = {
  id: string
  label: string
  style: { left: string }
}

/* ── the track-record lab ── */

export type TrackFieldId = 'sharpe' | 'skew' | 'kurtosis' | 'years'

export type TrackInput = Record<TrackFieldId, number>

export type ConfidenceId = '90' | '95' | '99'

export type Confidence = ChoiceOption<ConfidenceId> & {
  /** Probability of a false positive. */
  alpha: number
}

export type FrequencyId = 'diaria' | 'semanal' | 'mensual'

export type Frequency = ChoiceOption<FrequencyId> & {
  periodsPerYear: number
  /** Plural name of one observation: "días". */
  unit: string
  /** Adjective after "datos": "diarios". */
  adjective: string
}

export type TrackResult = {
  /** Observations needed to beat a Sharpe ratio of zero. */
  observations: number
  years: number
  /** Probability that the true Sharpe ratio is above zero, given the history the reader has. */
  probability: number
  /** Smallest annual Sharpe ratio the reader's history could show to be above zero. */
  provable: number
  frequency: Frequency
  confidence: Confidence
}

/* ── tables and charts ── */

export type StwRow = {
  id: string
  label: string
  /** In sample, out of sample or another market. */
  stretch: string
  /** Mean annual return of the best rule, as a fraction. */
  bestReturn: number
  /** p-value of the best rule tested alone. */
  nominal: number
  /** p-value once the whole search is accounted for (White's Reality Check). */
  adjusted: number
}

export type PersistenceDatum = {
  id: string
  label: string
  /** R² between backtest and live values of the metric. */
  share: number
}

/** What a lab component renders: a chart, its numbers and one sentence. */
export type LabView = {
  data: ChartDatum[]
  series: ChartSeries[]
  stats: StatItem[]
  reading: string
  label: string
}
